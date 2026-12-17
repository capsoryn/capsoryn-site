#!/usr/bin/env bash
# Build the Capsoryn site and serve it on https://<domain> from this server.
# Run after the domain's A record (and www, if you want it) points at this server:
#   /root/capsoryn/capsoryn-site/deploy/go-live.sh capsoryn.xyz
# Re-run it to publish a new version: it rebuilds, swaps the files in one step and keeps
# the last three builds. Touches only this site's nginx file, webroot and certificate.
set -euo pipefail
D=${1:?usage: go-live.sh <domain>}; D=${D,,}; D=${D#http://}; D=${D#https://}; D=${D%%/*}
IP=45.94.81.237
HERE="$(cd "$(dirname "$0")/.." && pwd)"
WEB=/var/www/$D; NG=/etc/nginx/sites-available/$D
say() { printf '\n== %s\n' "$*"; }

say "1. DNS"
got=$( (getent ahostsv4 "$D" || true) | awk '{print $1; exit}')
[ "$got" = "$IP" ] || { echo "$D resolves to '${got:-nothing}', not $IP. At MonoVM, add an A record for $D -> $IP (and one for www), wait a few minutes, re-run."; exit 1; }
WWW=""; [ "$( (getent ahostsv4 "www.$D" || true) | awk '{print $1; exit}')" = "$IP" ] && WWW="www.$D"
echo "ok${WWW:+ (www.$D too)}"
[ -e "$NG" ] && ! grep -q "capsoryn-site" "$NG" && { echo "$NG exists and is not ours; stopping."; exit 1; }

say "2. Build"
cd "$HERE"
pnpm install --frozen-lockfile >/dev/null
pnpm run sync >/dev/null
git diff --quiet -- content || echo "note: the docs changed since the last commit of capsoryn-site; commit content/ too."
rm -rf out
SITE_URL="https://$D" NEXT_TELEMETRY_DISABLED=1 pnpm run build >/dev/null
[ -f out/index.html ] && [ -f out/404.html ] || { echo "build produced no site"; exit 1; }
echo "ok: $(find out -type f | wc -l) files"

say "3. Publish files"
REL="$WEB/releases/$(date -u +%Y%m%d-%H%M%S)-$(git rev-parse --short HEAD)"
mkdir -p "$WEB/acme" "$REL"
cp -a out/. "$REL/"
chmod -R a+rX "$REL"
ln -sfn "$REL" "$WEB/current.tmp" && mv -T "$WEB/current.tmp" "$WEB/current"
ls -1dt "$WEB"/releases/* | tail -n +4 | xargs -r rm -rf
echo "ok: $WEB/current -> $(basename "$REL")"

say "4. Certificate"
if [ ! -f "/etc/letsencrypt/live/$D/fullchain.pem" ]; then
  cat > "$NG" <<CONF
# capsoryn-site: temporary HTTP block for the certificate challenge. Installed by go-live.sh.
server {
    listen 80; listen [::]:80;
    server_name $D ${WWW};
    location /.well-known/acme-challenge/ { root $WEB/acme; }
    location / { return 503; }
}
CONF
  ln -sf "$NG" "/etc/nginx/sites-enabled/$D"
  nginx -t -q && systemctl reload nginx
  certbot certonly --webroot -w "$WEB/acme" -d "$D" ${WWW:+-d "$WWW"} --non-interactive --agree-tos \
    --register-unsafely-without-email --deploy-hook "systemctl reload nginx"
fi
echo "ok: $(openssl x509 -enddate -noout -in "/etc/letsencrypt/live/$D/fullchain.pem")"

say "5. nginx"
python3 "$HERE/deploy/render.py" "$D" "$WWW" "$WEB" "/etc/letsencrypt/live/$D/fullchain.pem" \
  "/etc/letsencrypt/live/$D/privkey.pem" \
  "include /etc/letsencrypt/options-ssl-nginx.conf; ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;" > "$NG.new"
mv "$NG.new" "$NG"
ln -sf "$NG" "/etc/nginx/sites-enabled/$D"
nginx -t -q && systemctl reload nginx
echo ok

say "6. Checks"
sleep 1
for p in / /docs/ /docs/quickstart/ /spec/ /no-such-page/; do
  curl -s -o /dev/null -w "https://$D$p -> %{http_code}\n" "https://$D$p"
done
curl -s -o /dev/null -w "http://$D/ -> %{http_code} %{redirect_url}\n" "http://$D/"
[ -n "$WWW" ] && curl -s -o /dev/null -w "https://$WWW/ -> %{http_code} %{redirect_url}\n" "https://$WWW/"
curl -s "https://$D/" | grep -o "<title>[^<]*</title>"
echo "Done. To take it down: rm /etc/nginx/sites-enabled/$D && systemctl reload nginx"

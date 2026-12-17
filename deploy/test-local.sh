#!/usr/bin/env bash
# Try the real nginx config without a domain: a separate nginx process on 127.0.0.1:18080/18443
# with a self-signed certificate, serving the current out/ build. Never touches the live nginx.
#   deploy/test-local.sh [workdir]
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
T=${1:-$(mktemp -d)}; D=capsoryn.test
mkdir -p "$T/web/acme" "$T/web/current" "$T/logs" "$T/tmp"
cp -a "$HERE/out/." "$T/web/current/"
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj "/CN=$D" -keyout "$T/key.pem" -out "$T/cert.pem" 2>/dev/null
python3 "$HERE/deploy/render.py" "$D" "www.$D" "$T/web" "$T/cert.pem" "$T/key.pem" "" 18080 18443 > "$T/site.conf"
cat > "$T/nginx.conf" <<CONF
# workers run as root here only because the test folder may be private to root; the live site uses /var/www
user root;
pid $T/nginx.pid;
error_log $T/logs/error.log;
events {}
http {
    include /etc/nginx/mime.types;
    access_log off;
    client_body_temp_path $T/tmp; proxy_temp_path $T/tmp; fastcgi_temp_path $T/tmp; uwsgi_temp_path $T/tmp; scgi_temp_path $T/tmp;
    include $T/site.conf;
}
CONF
nginx -t -q -p "$T" -c "$T/nginx.conf"
nginx -p "$T" -c "$T/nginx.conf"
trap 'kill "$(cat "$T/nginx.pid")" 2>/dev/null || true' EXIT
sleep 0.5
C=(curl -sk --resolve "$D:18443:127.0.0.1" --resolve "www.$D:18443:127.0.0.1" --resolve "$D:18080:127.0.0.1")
fail=0
check() {  # name, expected, actual
  if [ "$2" = "$3" ]; then echo "[PASS] $1"; else echo "[FAIL] $1: expected '$2', got '$3'"; fail=1; fi
}
for p in / /docs/ /docs/quickstart/ /docs/security/ /spec/ /icon.svg; do
  check "GET $p" 200 "$("${C[@]}" -o /dev/null -w '%{http_code}' "https://$D:18443$p")"
done
check "missing page is 404" 404 "$("${C[@]}" -o /dev/null -w '%{http_code}' "https://$D:18443/nope/")"
"${C[@]}" "https://$D:18443/nope/" | grep -q "no page here" && echo "[PASS] 404 page is the site's own" || { echo "[FAIL] 404 page"; fail=1; }
check "/docs/quickstart without slash redirects" 301 "$("${C[@]}" -o /dev/null -w '%{http_code}' "https://$D:18443/docs/quickstart")"
check "http redirects to https" "301 https://$D/" "$("${C[@]}" -o /dev/null -w '%{http_code} %{redirect_url}' "http://$D:18080/")"
check "www redirects to the bare domain" "301 https://$D/" "$("${C[@]}" -o /dev/null -w '%{http_code} %{redirect_url}' "https://www.$D:18443/")"
check "POST refused" 403 "$("${C[@]}" -o /dev/null -w '%{http_code}' -X POST "https://$D:18443/")"
js=$(cd "$T/web/current" && ls _next/static/chunks/*.js | head -1)
"${C[@]}" -D - -o /dev/null "https://$D:18443/$js" | grep -qi "cache-control: public, max-age=31536000, immutable" \
  && echo "[PASS] build assets cached for good" || { echo "[FAIL] asset caching"; fail=1; }
h=$("${C[@]}" -D - -o /dev/null "https://$D:18443/")
for hdr in strict-transport-security content-security-policy x-content-type-options; do
  echo "$h" | grep -qi "^$hdr:" && echo "[PASS] header $hdr" || { echo "[FAIL] header $hdr"; fail=1; }
done
"${C[@]}" -H 'Accept-Encoding: gzip' -D - -o /dev/null "https://$D:18443/" | grep -qi "content-encoding: gzip" && echo "[PASS] gzip" || { echo "[FAIL] gzip"; fail=1; }
exit $fail

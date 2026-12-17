"""Render nginx.conf.tmpl for one domain. Used by go-live.sh and by test-local.sh.

python3 render.py DOMAIN WWW WEBROOT CERT KEY SSL_EXTRA [HTTP_PORT HTTPS_PORT]
WWW is "" when there is no www record.
"""

import sys
from pathlib import Path

domain, www, web, cert, key, ssl_extra = sys.argv[1:7]
http_port, https_port = (sys.argv[7:9] if len(sys.argv) > 7 else ("80", "443"))


def listen(port: str, ssl: bool) -> str:
    s = " ssl" if ssl else ""
    if port in ("80", "443"):
        return f"listen {port}{s}; listen [::]:{port}{s};"
    return f"listen 127.0.0.1:{port}{s};"  # local test


www_block = ""
if www:
    www_block = f"""server {{
    {listen(https_port, True)}
    server_name {www};
    ssl_certificate     {cert};
    ssl_certificate_key {key};
    {ssl_extra}
    return 301 https://{domain}$request_uri;
}}"""

t = (Path(__file__).parent / "nginx.conf.tmpl").read_text()
for k, v in {
    "DOMAIN": domain,
    "WWW": www,
    "ACME": f"{web}/acme",
    "ROOT": f"{web}/current",
    "CERT": cert,
    "KEY": key,
    "SSL_EXTRA": ssl_extra,
    "WWW_BLOCK": www_block,
}.items():
    t = t.replace(f"@{k}@", v)
t = t.replace("listen @HTTP_LISTEN@;", listen(http_port, False)).replace("listen @HTTPS_LISTEN@ ssl;", listen(https_port, True))
assert "@" not in t.replace("$request_uri", ""), "unrendered placeholder"
print(t, end="")

"""Read-only HTTP response security configuration audit. Python 3.10+."""
import argparse
import http.client
import json
import ssl
from pathlib import Path
from urllib.parse import urlsplit

def assess(headers, scheme):
    headers = [(k.lower(), v) for k, v in headers]
    values = {k: v for k, v in headers}
    findings = []
    def check(condition, title, fix):
        if condition:
            findings.append({"severity": "Review", "title": title, "remediation": fix})
    check(scheme != "https", "Unencrypted HTTP", "Serve the site over HTTPS and redirect HTTP to HTTPS.")
    check(scheme == "https" and "strict-transport-security" not in values, "HSTS not observed", "Configure Strict-Transport-Security after verifying HTTPS readiness.")
    check("content-security-policy" not in values, "CSP not observed", "Design a restrictive Content-Security-Policy suited to the application.")
    check("x-content-type-options" not in values or values["x-content-type-options"].lower() != "nosniff", "MIME protection not observed", "Set X-Content-Type-Options: nosniff.")
    check("x-frame-options" not in values and "frame-ancestors" not in values.get("content-security-policy", "").lower(), "Framing policy not observed", "Use CSP frame-ancestors to restrict framing.")
    check("referrer-policy" not in values, "Referrer policy not explicit", "Consider strict-origin-when-cross-origin or a stricter policy.")
    for key, value in headers:
        if key != "set-cookie":
            continue
        attrs = {part.strip().split("=", 1)[0].lower() for part in value.split(";")[1:]}
        check(scheme == "https" and "secure" not in attrs, "Cookie without Secure attribute", "Set Secure on sensitive cookies.")
        check("httponly" not in attrs, "Cookie without HttpOnly attribute", "Set HttpOnly on session cookies that do not need JavaScript access.")
        check("samesite" not in attrs, "Cookie without explicit SameSite", "Choose an explicit SameSite policy appropriate to the application.")
    return findings

def audit(url):
    u = urlsplit(url)
    if u.scheme not in ("http", "https") or not u.hostname or u.username or u.password or u.query or u.fragment:
        raise ValueError("Use an HTTP(S) URL without credentials, query or fragment.")
    conn = (http.client.HTTPSConnection(u.hostname, u.port, timeout=10, context=ssl.create_default_context())
            if u.scheme == "https" else http.client.HTTPConnection(u.hostname, u.port, timeout=10))
    try:
        conn.request("HEAD", u.path or "/", headers={"User-Agent": "WebsiteConfigurationAuditor/1.0"})
        response = conn.getresponse()
        findings = assess(response.getheaders(), u.scheme)
        return {"schema": 1, "status": response.status, "scope": "Single HEAD response; no redirect following or exploit tests.", "findings": findings}
    finally:
        conn.close()

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("url")
    p.add_argument("--authorized", action="store_true", help="Confirm permission to assess the URL.")
    p.add_argument("--output", default="audit-report.json")
    a = p.parse_args()
    if not a.authorized:
        p.error("Confirm permission with --authorized.")
    try:
        result = audit(a.url)
        Path(a.output).write_text(json.dumps(result, indent=2), encoding="utf-8")
    except (OSError, ValueError, http.client.HTTPException) as e:
        p.exit(1, "Audit failed: " + type(e).__name__ + "\n")
    print(f"HTTP {result['status']}; {len(result['findings'])} review items. Report: {a.output}")

if __name__ == "__main__":
    main()

import urllib.request

services = [
    "business-websites",
    "ecommerce",
    "custom-apps",
    "erp-crm",
    "ui-ux",
    "social-creatives",
    "facebook-ads",
    "seo",
    "chatbot",
    "automation",
    "hosting",
    "maintenance",
    "hire-student",
]

for s in services:
    url = f"http://localhost:3000/en/services/{s}"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=10) as resp:
            status = resp.status
            html = resp.read().decode('utf-8')
            # Check for technical specs and deliverables section indicators
            has_manifest = "Technical Infrastructure Manifest" in html or "Technical Architecture" in html or "Manifest" in html
            has_checklist = "Deliverables" in html or "Handover" in html
            print(f"{s.ljust(20)} -> {status} (Manifest present: {has_manifest}, Checklist present: {has_checklist})")
    except Exception as e:
        print(f"{s.ljust(20)} -> ERROR: {e}")

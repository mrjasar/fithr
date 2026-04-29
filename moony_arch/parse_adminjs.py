#!/usr/bin/env python3.11
import re, json

with open('/home/ubuntu/moony_arch/admin.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Extract all AJAX endpoints ($.post, $.get, $.ajax url:, fetch)
ajax_patterns = [
    r'\$\.post\s*\(\s*["\']([^"\']+)["\']',
    r'\$\.get\s*\(\s*["\']([^"\']+)["\']',
    r'url\s*:\s*["\']([^"\']+)["\']',
    r'fetch\s*\(\s*["\']([^"\']+)["\']',
    r'window\.location\s*=\s*["\']([^"\']+)["\']',
    r'window\.location\.href\s*=\s*["\']([^"\']+)["\']',
]

endpoints = set()
for pat in ajax_patterns:
    for m in re.finditer(pat, js):
        ep = m.group(1)
        if ep and len(ep) > 3 and not ep.startswith('http') or 'moony' in ep:
            endpoints.add(ep)

# Extract all function names
func_names = re.findall(r'function\s+(\w+)\s*\(', js)

# Extract PHP file references
php_files = re.findall(r'["\']([^"\']*\.php[^"\']*)["\']', js)

# Extract form action patterns
form_actions = re.findall(r'action\s*[=:]\s*["\']([^"\']+)["\']', js)

# Extract modal open/close patterns
modal_ops = re.findall(r'(?:openModal|closeModal|is-visible|modal)\s*[\(\'"]([^\'"\)]+)', js)

# Extract toastr calls
toastr_calls = re.findall(r'toastr\.\w+\s*\(["\']([^"\']+)["\']', js)

# Extract DataTable configurations
dt_configs = re.findall(r'DataTable\s*\(\s*\{([^}]{0,500})\}', js)

# Extract key variable assignments (BASE_URL, etc.)
base_urls = re.findall(r'(?:BASE_URL|baseUrl|base_url)\s*[=:]\s*["\']([^"\']+)["\']', js)

# Extract all route-like strings
routes = [ep for ep in endpoints if '/' in ep and len(ep) > 5]

# Extract select2 usages
select2 = re.findall(r'select2\s*\(\s*\{([^}]{0,300})\}', js)

# Print summary
print("=== ADMIN.JS ANALYSIS ===")
print(f"\nFile size: {len(js):,} chars")
print(f"\n--- Functions ({len(func_names)}) ---")
for f in sorted(set(func_names)):
    print(f"  {f}()")

print(f"\n--- PHP Files / AJAX Endpoints ({len(php_files)}) ---")
for p in sorted(set(php_files)):
    print(f"  {p}")

print(f"\n--- Routes/URLs ({len(routes)}) ---")
for r in sorted(routes):
    print(f"  {r}")

print(f"\n--- BASE_URL ---")
for b in base_urls:
    print(f"  {b}")

print(f"\n--- Toastr Notifications ---")
for t in toastr_calls[:20]:
    print(f"  {t}")

# Save full analysis
result = {
    'functions': sorted(set(func_names)),
    'php_files': sorted(set(php_files)),
    'ajax_endpoints': sorted(routes),
    'base_urls': base_urls,
    'toastr_messages': toastr_calls,
    'modal_operations': list(set(modal_ops)),
    'select2_configs': select2,
    'datatable_configs': dt_configs,
}

with open('/home/ubuntu/moony_arch/adminjs_analysis.json', 'w') as f:
    json.dump(result, f, indent=2, ensure_ascii=False)

print("\nSaved to adminjs_analysis.json")

#!/usr/bin/env python3.11
from bs4 import BeautifulSoup
import json, re

with open('/home/ubuntu/moony_arch/hours_page_source.html', 'r', encoding='utf-8') as f:
    html = f.read()

soup = BeautifulSoup(html, 'html.parser')

# ---- HEAD: scripts and stylesheets ----
scripts_ext = [s['src'] for s in soup.find_all('script', src=True)]
scripts_inline = []
for s in soup.find_all('script', src=False):
    txt = s.get_text().strip()
    if txt:
        scripts_inline.append(txt[:600])

stylesheets = [l['href'] for l in soup.find_all('link', rel='stylesheet') if l.get('href')]

# ---- SIDEBAR NAV ----
nav_links = []
sidebar = soup.find(id='sidebar-wrapper')
if sidebar:
    for a in sidebar.find_all('a'):
        text = a.get_text(strip=True).replace('\n',' ')
        href = a.get('href','')
        if text or href:
            nav_links.append({'text': text, 'href': href})

# ---- MAIN CONTENT STRUCTURE ----
content = soup.find(id='content-wrapper')
content_structure = {}
if content:
    # Top breadcrumb
    bc = content.find(class_='pageBreadCrumb')
    content_structure['breadcrumb'] = bc.get_text(strip=True) if bc else ''
    
    # Page title
    pt = content.find(class_='pageTitle')
    content_structure['pageTitle'] = pt.get_text(strip=True) if pt else ''
    
    # Nav pills (tabs)
    pills = content.find(class_='nav-pills')
    if pills:
        content_structure['tabs'] = [{'text': a.get_text(strip=True), 'href': a.get('href','')} 
                                      for a in pills.find_all('a')]
    
    # Table headers
    table_headers = content.find_all(class_='tableHeader')
    content_structure['tableHeaders'] = [th.get_text(strip=True)[:200] for th in table_headers]
    
    # Tables
    tables = content.find_all('table')
    content_structure['tables'] = []
    for t in tables:
        thead = t.find('thead')
        cols = [th.get_text(strip=True) for th in thead.find_all('th')] if thead else []
        content_structure['tables'].append({
            'id': t.get('id',''),
            'classes': t.get('class',[]),
            'columns': cols
        })

# ---- MODALS ----
modals = []
for m in soup.find_all(class_='modal'):
    mid = m.get('id','')
    title_el = m.find(class_='modal-title')
    title = title_el.get_text(strip=True) if title_el else ''
    # Find form fields
    fields = []
    for inp in m.find_all(['input','select','textarea']):
        name = inp.get('name') or inp.get('id') or inp.get('class',[''])[0]
        ftype = inp.get('type', inp.name)
        fields.append({'name': name, 'type': ftype})
    # Find AJAX calls in modal scripts
    modal_scripts = []
    for s in m.find_all('script'):
        txt = s.get_text().strip()
        if txt:
            modal_scripts.append(txt[:300])
    modals.append({'id': mid, 'title': title, 'fields': fields, 'scripts': modal_scripts})

# ---- AJAX ENDPOINTS from inline scripts ----
ajax_endpoints = []
for s in soup.find_all('script', src=False):
    txt = s.get_text()
    # Find $.post, $.get, $.ajax, fetch calls
    for m in re.finditer(r'(?:url\s*:\s*["\']|(?:\$\.post|fetch)\s*\(\s*["\'])([^"\']+)["\']', txt):
        ep = m.group(1)
        if ep and not ep.startswith('http') or 'moony.si' in ep:
            ajax_endpoints.append(ep)

# ---- FORMS ----
forms = []
for form in soup.find_all('form'):
    action = form.get('action','')
    method = form.get('method','get')
    fid = form.get('id','')
    fields = []
    for inp in form.find_all(['input','select','textarea']):
        name = inp.get('name') or inp.get('id','')
        ftype = inp.get('type', inp.name)
        fields.append({'name': name, 'type': ftype})
    forms.append({'id': fid, 'action': action, 'method': method, 'fields': fields})

# ---- COMPILE REPORT ----
report = {
    'external_scripts': scripts_ext,
    'stylesheets': stylesheets,
    'nav_links': nav_links,
    'content_structure': content_structure,
    'modals': modals,
    'forms': forms,
    'ajax_endpoints': list(set(ajax_endpoints)),
    'inline_scripts_preview': scripts_inline,
}

with open('/home/ubuntu/moony_arch/page_structure.json', 'w') as f:
    json.dump(report, f, indent=2, ensure_ascii=False)

print("Done. Saved to page_structure.json")
print(f"  Scripts: {len(scripts_ext)}")
print(f"  Stylesheets: {len(stylesheets)}")
print(f"  Nav links: {len(nav_links)}")
print(f"  Modals: {len(modals)}")
print(f"  Forms: {len(forms)}")
print(f"  AJAX endpoints: {len(set(ajax_endpoints))}")
print(f"  Inline scripts: {len(scripts_inline)}")

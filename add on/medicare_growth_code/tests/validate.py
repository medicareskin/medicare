#!/usr/bin/env python3
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json, sys, argparse, re, xml.etree.ElementTree as ET
class Page(HTMLParser):
    def __init__(self):super().__init__();self.h1=0;self.links=[];self.ids=set();self.canonical=[];self.robots=[];self.schemas=[];self.current=False;self.text=[];self.image_errors=[]
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if t=='h1':self.h1+=1
        if a.get('id'):
            assert a['id'] not in self.ids, 'duplicate id';self.ids.add(a['id'])
        if t=='a' and a.get('href'):self.links.append(a['href'])
        if t=='link' and a.get('rel')=='canonical':self.canonical.append(a.get('href'))
        if t=='meta' and a.get('name')=='robots':self.robots.append(a.get('content',''))
        if t=='script' and a.get('type')=='application/ld+json':self.current=True;self.text=[]
        if t=='img' and not all(a.get(x) for x in ('width','height','alt','src')):self.image_errors.append(a)
    def handle_data(self,d):
        if self.current:self.text.append(d)
    def handle_endtag(self,t):
        if t=='script' and self.current:self.schemas.append(json.loads(''.join(self.text)));self.current=False
p=argparse.ArgumentParser();p.add_argument('directory');p.add_argument('--production',action='store_true');a=p.parse_args();root=Path(a.directory);pages=list(root.rglob('index.html'));assert pages,'No pages'
canon=set();errors=[]
for f in pages:
    try:
        raw=f.read_text();x=Page();x.feed(raw);assert x.h1==1,'expected exactly one H1';assert len(x.canonical)==1,'expected one canonical';assert len(x.robots)==1,'expected one robots directive';assert not x.image_errors,'missing image dimensions/alt';assert x.canonical[0] not in canon,'duplicate canonical';canon.add(x.canonical[0]);assert '#main' in x.links and 'main' in x.ids,'skip link broken'
        if a.production:
            assert 'noindex' not in x.robots[0] and '[INSERT_EXACT_' not in raw and 'DEVELOPER PREVIEW' not in raw,'unresolved production value or noindex';assert len(x.schemas)==1,'expected exactly one schema graph';assert x.schemas[0]==json.loads((f.parent/'schema.json').read_text()),'schema mismatch'
            for node in x.schemas[0]['@graph']:
                if 'FAQPage' in node.get('@type',[]):
                    from html import escape
                    for q in node['mainEntity']:
                        assert escape(q['name']) in raw and escape(q['acceptedAnswer']['text']) in raw,'FAQ not visible'
        else:assert 'noindex' in x.robots[0] and not x.schemas,'preview must not be indexable or embed unverified schema'
        for l in x.links:
            if l.startswith('/') and not l.startswith('//'):
                target=urlsplit(l).path
                assert (root/target.lstrip('/')/'index.html').exists() or (root/target.lstrip('/')).is_file(),'broken internal link '+l
    except Exception as e:errors.append(f'{f}: {e}')
if a.production:
    ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'};urls={x.text for x in ET.parse(root/'sitemap.xml').findall('.//s:loc',ns)};assert urls==canon,'sitemap/canonical mismatch';assert '[INSERT_EXACT_' not in (root/'llms.txt').read_text();assert '[INSERT_EXACT_' not in (root/'robots.txt').read_text()
else:assert 'Disallow: /' in (root/'robots.txt').read_text()
if errors:raise SystemExit('\n'.join(errors))
print('PASS:',len(pages),'pages; canonical, heading, links, schema and release checks')

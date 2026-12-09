#!/usr/bin/env python3
from pathlib import Path
from html.parser import HTMLParser
import json, sys
root=Path(sys.argv[1]); c=json.loads((Path(__file__).resolve().parents[1]/'config/clinic.json').read_text())
class Contacts(HTMLParser):
    def __init__(self): super().__init__(); self.links=set(); self.images=set()
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='a': self.links.add(a.get('href',''))
        if tag=='img': self.images.add(a.get('src',''))
qrpages={root/'index.html', root/'book-appointment/index.html',root/'locations/yelachenahalli/index.html'}
for f in root.rglob('index.html'):
    p=Contacts();p.feed(f.read_text());assert {c['mapsUrl'],c['whatsappUrl'],'tel:'+c['phone']}<=p.links, f
    graph=json.loads((f.parent/'schema.json').read_text())['@graph'];clinic=next(n for n in graph if n.get('@type')=='MedicalClinic')
    assert clinic['hasMap']==c['mapsUrl'] and clinic['contactPoint']['url']==c['whatsappUrl'],f
    if f in qrpages: assert {'/assets/qr/whatsapp.png','/assets/qr/google-maps.png'}<=p.images, f
    for url in p.images:
        if url.startswith('/assets/qr/'):assert (root/url.lstrip('/')).is_file(),url
for name in ('whatsapp','google-maps'):
    for ext in ('png','svg'):assert (root/'assets/qr'/f'{name}.{ext}').is_file()
assert c['mapsUrl'] in (root/'llms.txt').read_text() and c['whatsappUrl'] in (root/'llms.txt').read_text()
print('PASS: all pages have exact contact links and matching clinic schema; three QR display pages; four QR assets; llms links')

#!/usr/bin/env python3
"""Optional IndexNow submitter. Network action only when developer runs explicitly after approval."""
import argparse,json,re,urllib.parse,urllib.request
p=argparse.ArgumentParser();p.add_argument('--key',required=True);p.add_argument('--host',default='www.medicareskin.com');p.add_argument('--submit',action='store_true');p.add_argument('urls',nargs='+');a=p.parse_args()
if not re.fullmatch('[a-zA-Z0-9-]{8,128}',a.key):raise SystemExit('Invalid IndexNow key')
for u in a.urls:
    x=urllib.parse.urlsplit(u)
    if x.scheme!='https' or x.hostname!=a.host or x.query or x.fragment:raise SystemExit('Only canonical public HTTPS URLs on the exact host are accepted')
    if x.path.startswith(('/admin','/private','/patient','/portal','/api','/staging','/preview','/search')):raise SystemExit('Private/internal URLs are not accepted')
payload={'host':a.host,'key':a.key,'keyLocation':f'https://{a.host}/{a.key}.txt','urlList':a.urls}
if not a.submit:print(json.dumps(payload,indent=2));raise SystemExit('Dry run; host key file and validate public pages before --submit')
request=urllib.request.Request('https://api.indexnow.org/indexnow',data=json.dumps(payload).encode(),headers={'Content-Type':'application/json; charset=utf-8'},method='POST')
with urllib.request.urlopen(request,timeout=15) as response:print('IndexNow HTTP',response.status)

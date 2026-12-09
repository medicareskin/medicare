#!/usr/bin/env python3
"""Dependency-free HTML/JSON-LD builder. Preview by default; fail closed for production."""
from pathlib import Path
import argparse, json, re, shutil, html, datetime, urllib.parse, xml.etree.ElementTree as ET
from string import Template
ROOT=Path(__file__).resolve().parent
load=lambda p: json.loads((ROOT/p).read_text(encoding='utf-8'))
E=lambda s: html.escape(str(s),quote=True)
C=load('config/clinic.json'); A=load('config/site-architecture.json'); CONTENT=load('config/content.json')
BASE=C['origin'].rstrip('/'); CL=BASE+'/#clinic'; DR=BASE+'/doctors/dr-sujay-m#physician'; WS=BASE+'/#website'
DOCTOR='/doctors/dr-sujay-m'; BOOK='/book-appointment'; LOCAL='/locations/yelachenahalli'; HUB='/treatments'; EDIT='/editorial-policy'
MAP={x['slug']:x for x in A['routes']}
PAGES={p['slug']:p for p in CONTENT}
for r in A['routes']:
    if r['status']=='reference' and r['slug'] not in PAGES:
        PAGES[r['slug']]={'slug':r['slug'],'h1':r['h1'],'title':r['h1']+' | Medicare Skin','summary':{'/':'Medicare Skin and Cosmetic Clinic in South Bengaluru provides dermatologist-led assessment of skin and hair concerns. Consult Dr. Sujay M to discuss diagnosis, treatment choices, risks and follow-up.','/doctors/dr-sujay-m':'Dr. Sujay M, MBBS, DDVL, is the clinic’s dermatologist and cosmetologist. Consult the clinic for individualized medical assessment and treatment planning.','/locations/yelachenahalli':'Medicare Skin and Cosmetic Clinic is located near Yelachenahalli Metro Station on Kanakapura Road in South Bengaluru. Confirm consultation hours and directions before visiting.','/editorial-policy':'Medical information is educational, evidence-based and subject to clinical review before publication.','/book-appointment':'Request a consultation through the clinic’s approved booking channel. An appointment is confirmed only by clinic staff.'}.get(r['slug'],'Explore dermatologist-led assessment and treatment information. Treatment suitability, availability, expected recovery and costs require individual clinical assessment.'),'pillar':r['pillar']}

PAGES['/']['faqs']=[['Where is Medicare Skin and Cosmetic Clinic?','The clinic is near Yelachenahalli Metro Station on Kanakapura Road in South Bengaluru. Check the clinic contact section for current directions.'],['How can I request an appointment?','Call the clinic on +91 92428 55707 or use the official WhatsApp link to request a consultation. Clinic staff confirm appointments.'],['Are all dermatology procedures appropriate for every patient?','No. Clinical examination, medical history, individual risks and treatment availability determine the options.']]

def valid_https(u):
    x=urllib.parse.urlsplit(u); return x.scheme=='https' and bool(x.hostname) and not re.search(r'[\s\[\]<>]',u)
def contains_placeholder(v): return '[INSERT_EXACT_' in str(v)
def validate_config(integration=False):
    errors=[]
    required=['registration','street','phone','email']
    for key in required:
        if not C.get(key) or contains_placeholder(C[key]): errors.append(key+' requires a verified value')
    if (not integration and not C['confirmedByClinic']) or not C['siteDeploymentApproved']: errors.append('Clinic details and deployment must be explicitly approved')
    if not re.fullmatch(r'\+91[6-9]\d{9}|\+91\d{10}',C['phone']): errors.append('phone must be E.164 +91 followed by ten digits')
    if C['whatsapp'] and not re.fullmatch(r'91\d{10}',C['whatsapp']): errors.append('whatsapp must be 91 followed by ten digits')
    if C.get('whatsappUrl') != 'https://wa.me/'+C['whatsapp']:errors.append('WhatsApp URL must match the verified number')
    if not valid_https(C.get('mapsUrl','')) or urllib.parse.urlsplit(C['mapsUrl']).hostname not in ('maps.app.goo.gl','www.google.com','maps.google.com'):errors.append('Verified Google Maps link required')
    for name in ('whatsapp','google-maps'):
        for ext in ('png','svg'):
            if not (ROOT/'assets/qr'/f'{name}.{ext}').is_file():errors.append('Missing QR asset: '+name+'.'+ext)
    if not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',C['email']):errors.append('email format invalid')
    if C['latitude'] or C['longitude']:
        try:
            if not 12.7<float(C['latitude'])<13.3 or not 77.2<float(C['longitude'])<77.9:errors.append('Coordinates must be checked against Bengaluru clinic')
        except ValueError: errors.append('Coordinates must be decimal numbers')
    for key in ('bookingUrl','privacyUrl'):
        if C[key] and not valid_https(C[key]): errors.append(key+' must be a valid HTTPS URL')
    for key in ('clinicSameAs','doctorSameAs'):
        for u in C[key]:
            if not valid_https(u):errors.append(key+' contains unverified URL; remove unavailable entries rather than invent')
    for key in ('heroImagePath','socialImagePath','fontPath'):
        p=C[key]
        if p and (not p.startswith('/assets/') or '..' in p or not (ROOT/p.lstrip('/')).is_file()):errors.append(key+' must reference an existing local asset under assets/')
    if not C['approvedRoutes']:errors.append('No routes approved for publication')
    for r in C['approvedRoutes']:
        if r not in PAGES:errors.append('Unknown or unimplemented route: '+r);continue
        if r not in ('/',BOOK,LOCAL,DOCTOR,HUB,EDIT) and MAP[r]['parent'] not in C['approvedRoutes']:errors.append('Approve parent hub for '+r)
        if r in {p['slug'] for p in CONTENT}:
            try:
                d=datetime.date.fromisoformat(C['reviewDates'][r]);assert d<=datetime.date.today()
            except (KeyError,ValueError,AssertionError):errors.append('Valid actual clinical approval date required: '+r)
    for r in ['/',DOCTOR,BOOK,LOCAL,EDIT,HUB]:
        if r not in C['approvedRoutes']:errors.append('Core route must be approved: '+r)
    if errors:raise SystemExit('Production blocked:\n- '+'\n- '.join(errors))

def refs(p):return ''.join(f'<li><a href="{E(u)}">{E(n)}</a></li>' for n,u in p.get('references',[]))
def links(routes):return ''.join(f'<li><a href="{E(r)}">{E(PAGES[r]["h1"])}</a></li>' for r in dict.fromkeys(routes) if r in ACTIVE)
def button(url,label,secondary=False):return f'<a class="button{" secondary" if secondary else ""}" href="{E(url)}">{E(label)}</a>'
def head(p,g,hero):
    canonical=BASE+p['slug'];image=C['socialImagePath'];extra='';pre='';geo='';card='summary'
    if PROD:
        if C['latitude'] and C['longitude']:geo=f'<meta name="geo.position" content="{E(C["latitude"])};{E(C["longitude"])}">\n<meta name="ICBM" content="{E(C["latitude"])}, {E(C["longitude"])}">'
        if image:
            url=BASE+image;card='summary_large_image'
            extra=f'<meta property="og:image" content="{E(url)}">\n<meta property="og:image:alt" content="{E(C["socialImageAlt"])}">\n<meta name="twitter:image" content="{E(url)}">\n<meta name="twitter:image:alt" content="{E(C["socialImageAlt"])}">'
        if hero:pre+=f'<link rel="preload" as="image" href="{E(C["heroImagePath"])}" fetchpriority="high">\n'
        if C['fontPath']:pre+=f'<link rel="preload" as="font" type="font/woff2" href="{E(C["fontPath"])}" crossorigin>\n<link rel="stylesheet" href="/assets/local-font.css">\n'
    payload=json.dumps(g,ensure_ascii=False,indent=2).replace('<','\\u003c')
    return Template((ROOT/'templates/head-tags.html').read_text()).substitute(title=E(p['title']),description=E(p['summary']),robots='index,follow,max-image-preview:large' if PROD else 'noindex,nofollow',canonical=E(canonical),brand=E(C['name']),geo_tags=geo,twitter_card=card,social_tags=extra,preloads=pre,schema_script='<script type="application/ld+json">\n'+payload+'\n</script>' if PROD else '')

def graph(p,template=False):
    # Values in the standalone template are intentionally unresolved; preview never embeds them.
    c=C; url=BASE+p['slug']; facts=PROD or template
    clinic={'@type':'MedicalClinic','@id':CL,'name':c['name'],'url':BASE+'/','medicalSpecialty':'https://schema.org/Dermatology','areaServed':[{'@type':'Place','name':n} for n in c['areaServed']],'employee':{'@id':DR}}
    doc={'@type':['Person','Physician'],'@id':DR,'name':c['doctor'],'url':BASE+DOCTOR,'jobTitle':'Dermatologist & Cosmetologist','medicalSpecialty':'https://schema.org/Dermatology','worksFor':{'@id':CL},'knowsAbout':[{'@type':'Thing','name':n} for n in ['Acne','Eczema','Psoriasis','Melasma','Alopecia','Acne scarring','Dermatology']]}
    # Physician is also a medical-business type in Schema.org; Person supplies person-specific credentials.
    if facts:
        clinic.update(telephone=c['phone'],email=c['email'],address={'@type':'PostalAddress','streetAddress':c['street'],'addressLocality':c['city'],'addressRegion':c['region'],'postalCode':c['postalCode'],'addressCountry':c['country']},sameAs=c['clinicSameAs'])
        if c['latitude'] and c['longitude']:clinic['geo']={'@type':'GeoCoordinates','latitude':float(c['latitude']),'longitude':float(c['longitude'])}
        if c.get('mapsUrl'):clinic['hasMap']=c['mapsUrl']
        elif c['mapsPlaceId']:clinic['hasMap']='https://www.google.com/maps/search/?api=1&query=Medicare+Skin&query_place_id='+urllib.parse.quote(c['mapsPlaceId'])
        if c.get('whatsappUrl'):clinic['contactPoint']={'@type':'ContactPoint','contactType':'appointment enquiries','telephone':c['phone'],'url':c['whatsappUrl']}
        doc.update(hasCredential=[{'@type':'EducationalOccupationalCredential','name':x.strip()} for x in c['credentials'].split(',')],identifier={'@type':'PropertyValue','propertyID':'Medical council registration','value':c['registration']},sameAs=c['doctorSameAs'])
    website={'@type':'WebSite','@id':WS,'url':BASE+'/','name':c['name'],'publisher':{'@id':CL},'inLanguage':'en-IN'}
    page={'@type':'MedicalWebPage' if p.get('procedure') else 'WebPage','@id':url+'#webpage','url':url,'name':p['h1'],'description':p['summary'],'inLanguage':'en-IN','isPartOf':{'@id':WS},'publisher':{'@id':CL},'about':{'@id':CL},'breadcrumb':{'@id':url+'#breadcrumb'}}
    if p.get('procedure') and (template or (PROD and p['slug'] in c['reviewDates'])):page.update(reviewedBy={'@id':DR},lastReviewed=c['reviewDates'].get(p['slug'],'[INSERT_EXACT_MEDICAL_REVIEW_DATE]'))
    parents=[('/', 'Home')]+([] if p['slug']=='/' else ([(MAP[p['slug']]['parent'],PAGES[MAP[p['slug']]['parent']]['h1'])] if MAP[p['slug']]['parent'] not in ('/',p['slug']) and MAP[p['slug']]['parent'] in PAGES and (template or MAP[p['slug']]['parent'] in ACTIVE) else [])+[(p['slug'],p['h1'])])
    breadcrumb={'@type':'BreadcrumbList','@id':url+'#breadcrumb','itemListElement':[{'@type':'ListItem','position':i+1,'name':name,'item':BASE+route} for i,(route,name) in enumerate(parents)]}
    nodes=[clinic,doc,website,page,breadcrumb]
    procedure_pages=[p] if p.get('procedure') else ([x for x in CONTENT if template or x['slug'] in ACTIVE] if p['slug']=='/' else [])
    for x in procedure_pages:
        node={'@type':'MedicalProcedure','@id':BASE+x['slug']+'#procedure','name':x['procedure'],'description':x['summary'],'url':BASE+x['slug']}
        nodes.append(node)
    if p.get('procedure'):
        page['about']={'@id':url+'#procedure'}
        page['citation']=[u for _,u in p.get('references',[])]
    if p.get('faqs'):
        # One WebPage ID, with both types; visible questions and accepted answers are generated from the same array.
        page['@type']=['MedicalWebPage','FAQPage'] if p.get('procedure') else ['WebPage','FAQPage'];page['mainEntity']=[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in p['faqs']]
    return {'@context':'https://schema.org','@graph':nodes}

def body(p):
    r=p['slug'];s=''
    if p.get('procedure'):
        s='<section class="answer" aria-labelledby="answer-heading"><h2 id="answer-heading">What is '+E(p['procedure'].lower())+'?</h2><p>'+E(p['summary'])+'</p></section>'
        for title,text in p['sections']:s+=f'<section class="section"><h2>{E(title)}</h2><p>{E(text)}</p></section>'
        if p.get('comparison'):
            s+='<section class="section"><h2>Treatment options compared</h2><p>These are possible clinical options, not confirmation that every device or procedure is available at the clinic.</p><div class="table-scroll" tabindex="0" role="region" aria-label="Acne scar treatment comparison"><table><caption>Comparison of acne scar procedures</caption><thead><tr>'+''.join(f'<th scope="col">{E(x)}</th>' for x in ['Procedure','Potential use','Method','Risks and recovery'])+'</tr></thead><tbody>'+''.join('<tr><th scope="row">'+E(row[0])+'</th>'+''.join('<td>'+E(v)+'</td>' for v in row[1:])+'</tr>' for row in p['comparison'])+'</tbody></table></div></section>'
        s+='<section class="section"><h2>Frequently asked questions</h2>'+''.join(f'<details open><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in p['faqs'])+'</section><section class="section"><h2>Medical references</h2><ul>'+refs(p)+'</ul></section>'
    elif r==DOCTOR:s='<section class="section"><h2>Qualifications and professional registration</h2><p>'+E(C['doctor'])+' · '+E(C['credentials'])+'</p>'+('<p>Medical council registration: '+E(C['registration'])+'</p>' if PROD else '<p>Registration and qualification verification required before release.</p>')+'<h2>Clinical focus</h2><p>Skin conditions, acne, pigment disorders, hair and scalp concerns, and assessment of dermatological procedures.</p></section>'
    elif r==EDIT:s='<section class="section"><h2>Review process</h2><p>Draft content is checked against clinical sources and reviewed by the named dermatologist before release. Review dates represent actual approvals. Corrections should be reported to the clinic through the contact channel. Educational content is not a personal diagnosis.</p><h2>Medical communication</h2><p>We do not promise cures, guaranteed cosmetic outcomes or universal suitability. Information on risks, alternatives and limitations is included. Patient information and images require appropriate consent and secure handling.</p></section>'
    elif r==BOOK:s='<section class="section"><h2>Request a consultation</h2><p>Call or use the official WhatsApp link to request a consultation. Do not send medical records, photographs, prescriptions or sensitive health details in initial messages. A request is not a confirmed appointment.</p>'+PRIMARY+'</section>'
    elif r==LOCAL:s='<section class="section"><h2>One clinic in South Bengaluru</h2><p>Patients can travel to the Yelachenahalli location from nearby JP Nagar, Jayanagar, Banashankari and Kanakapura Road, or from other Bengaluru neighborhoods. This website does not imply that the clinic operates separate branches there.</p></section>'
    else:
        child=[x['slug'] for x in A['routes'] if x['parent']==r and x['slug'] in ACTIVE and x['slug']!=r]
        if r=='/':child=[x['slug'] for x in CONTENT if x['slug'] in ACTIVE]+[HUB,DOCTOR,LOCAL]
        s='<section class="section"><h2>Explore care information</h2><div class="cards">'+''.join(f'<section class="panel"><h3><a href="{E(x)}">{E(PAGES[x]["h1"])}</a></h3><p>{E(PAGES[x]["summary"])}</p></section>' for x in dict.fromkeys(child) if x in ACTIVE)+'</div></section>'
    if not p.get('procedure') and p.get('faqs'):
        s+='<section class="section"><h2>Frequently asked questions</h2>'+''.join(f'<details open><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in p['faqs'])+'</section>'
    if r=='/treatments/clinical-dermatology':
        s+='<section class="section"><h2>Medical skin concerns</h2><p>Seek assessment for persistent acne, rashes, itching, pigment changes or a changing skin lesion. A dermatologist distinguishes different causes and discusses the need for investigations or follow-up. Sudden breathing difficulty, severe blistering or rapidly worsening illness requires urgent medical care.</p></section>'
    return s

def build(out):
    global PROD,ACTIVE,PRIMARY
    ACTIVE=set(C['approvedRoutes']) if PROD else set(PAGES)
    out.mkdir(parents=True,exist_ok=True)
    shutil.copytree(ROOT/'assets',out/'assets',dirs_exist_ok=True)
    if PROD and C['fontPath']:
        (out/'assets/local-font.css').write_text('@font-face{font-family:MedicareLocal;src:url('+json.dumps(C['fontPath'])+') format("woff2");font-display:optional;font-style:normal;font-weight:100 900}\n:root{font-family:MedicareLocal,system-ui,sans-serif}\n')
    if PROD:
        phone='tel:'+C['phone']
        PRIMARY=button(C['bookingUrl'] or phone,'Request appointment')
        sticky=button(phone,'Call',True)+button(C['whatsappUrl'],'WhatsApp',True)+button(C['mapsUrl'],'Directions',True)+(button(C['bookingUrl'],'Book appointment') if C['bookingUrl'] else button(BOOK,'Appointment'))
        map_url=C['mapsUrl']
        hours=E(C['consultationHours']) if C['consultationHours'] else 'Please call to confirm consultation hours.'
        details=f'<p>{E(C["name"])}<br>{E(C["street"])}, Bengaluru {E(C["postalCode"])}</p><p>{hours}</p><p>Areas served: {E(', '.join(C['areaServed']))}. One physical clinic in Yelachenahalli.</p><p><a href="{E(phone)}">{E(C["phone"])}</a> · <a href="mailto:{E(C["email"])}">{E(C["email"])}</a></p><div class="contact-actions">{button(C["whatsappUrl"],"WhatsApp",True)}{button(map_url,"Directions",True)}</div><p class="muted">WhatsApp for appointment enquiries only. Avoid sharing sensitive medical information in initial messages.</p>'
    else:
        PRIMARY='<span class="button" aria-disabled="true">Request appointment (preview)</span>';sticky='<span class="button secondary" aria-disabled="true">Call</span><span class="button secondary" aria-disabled="true">WhatsApp</span>'+PRIMARY;details='<p>Yelachenahalli, South Bengaluru · clinic contact and hours pending verification.</p>'
    for r in sorted(ACTIVE):
        p=PAGES[r];g=graph(p);hero=''
        if PROD and r=='/' and C['heroImagePath']:hero=f'<img src="{E(C["heroImagePath"])}" width="{int(C["heroWidth"])}" height="{int(C["heroHeight"])}" alt="Medicare Skin clinic" fetchpriority="high" decoding="async">'
        review=''
        if p.get('procedure'):review='<div class="review"><strong>Medical review: '+E(C['doctor'])+'</strong><p>'+E(C['credentials'])+' · '+('Reviewed on <time datetime="'+E(C['reviewTimestamp'] if C['reviewDates'][r]==C['reviewTimestamp'][:10] else C['reviewDates'][r])+'">'+E('8 December 2026, 3:55 PM IST' if C['reviewDates'][r]=='2026-12-08' else C['reviewDates'][r])+'</time>' if PROD else 'Clinical review recorded 8 December 2026, 3:55 PM IST; preview only.')+'</p><a href="'+DOCTOR+'">Doctor profile</a> · <a href="'+EDIT+'">Editorial policy</a></div>'
        qr_panel=''
        if PROD and r in ('/',BOOK,LOCAL):
            qr_panel='<div class="contact-qr-grid" aria-label="Scan clinic contact QR codes">'+''.join(f'<figure class="contact-qr"><a href="{E(url)}"><img src="/assets/qr/{name}.png" width="180" height="180" alt="Scan to {E(action)}" loading="lazy" decoding="async"></a><figcaption><a href="{E(url)}">{E(label)}</a><br><span>Scan with your phone camera or tap the link.</span></figcaption></figure>' for name,url,action,label in [('whatsapp',C['whatsappUrl'],'open clinic WhatsApp','WhatsApp enquiries'),('google-maps',C['mapsUrl'],'open clinic directions','Google Maps directions')])+'</div>'
        parent=MAP[r]['parent']; rel=[parent]+[x['slug'] for x in A['routes'] if x['parent']==parent and x['slug']!=r][:3]+[DOCTOR,HUB,BOOK,LOCAL]
        nav=''.join(f'<a href="{q}">{label}</a>' for q,label in [(HUB,'Treatments'),(DOCTOR,'Doctor'),(LOCAL,'Visit'),(BOOK,'Appointment')] if q in ACTIVE)
        crumbs='<a href="/">Home</a>'+(' / <a href="'+E(parent)+'">'+E(PAGES[parent]['h1'])+'</a>' if parent not in ('/',r) and parent in ACTIVE else '')+(' / <span aria-current="page">'+E(p['h1'])+'</span>' if r!='/' else '')
        footer='<a href="'+EDIT+'">Editorial policy</a>'+(' · <a href="'+E(C['privacyUrl'])+'">Privacy policy</a>' if PROD and C['privacyUrl'] else '')
        page=Template((ROOT/'templates/page.html').read_text()).substitute(head=head(p,g,hero),nav=nav,preview_notice='' if PROD else '<p class="draft">DEVELOPER PREVIEW — non-indexable reference only. Contact controls disabled.</p>',breadcrumbs=crumbs,h1=E(p['h1']),summary=E(p['summary']),primary_cta=PRIMARY,hero=hero,review=review,content=body(p),clinic_details=details+qr_panel,related='<ul>'+links(x for x in rel if x!=r)+'</ul>',brand=E(C['name']),footer_links=footer,sticky=sticky)
        dest=out/r.lstrip('/')/'index.html';dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(page,encoding='utf-8')
        if PROD:(dest.parent/'schema.json').write_text(json.dumps(g,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
    # Preview must never be indexed; production includes only approved URLs in sitemap and llms file.
    if PROD:
        (out/'robots.txt').write_text(robots(BASE,C['allowTrainingCrawlers']))
        ns='http://www.sitemaps.org/schemas/sitemap/0.9';ET.register_namespace('',ns);root=ET.Element('{'+ns+'}urlset')
        for r in sorted(ACTIVE):
            u=ET.SubElement(root,'{'+ns+'}url');ET.SubElement(u,'{'+ns+'}loc').text=BASE+r
            if r in C['reviewDates']:ET.SubElement(u,'{'+ns+'}lastmod').text=C['reviewDates'][r]
        ET.ElementTree(root).write(out/'sitemap.xml',encoding='utf-8',xml_declaration=True)
        (out/'llms.txt').write_text(llms(ACTIVE,True),encoding='utf-8')
    else:(out/'robots.txt').write_text('User-agent: *\nDisallow: /\n')
    return len(ACTIVE)

def robots(base,training=True):
    common='Allow: /\nDisallow: /admin/\nDisallow: /wp-admin/\nDisallow: /staging/\nDisallow: /preview/\nDisallow: /private/\nDisallow: /patient/\nDisallow: /patients/\nDisallow: /portal/\nDisallow: /api/\nDisallow: /search\nDisallow: /*?s=\n'
    agents=['*','Googlebot','Bingbot','OAI-SearchBot','ChatGPT-User','PerplexityBot','Perplexity-User','Claude-SearchBot','Claude-User']
    tr=['GPTBot','ClaudeBot','Google-Extended']
    return '\n'.join('User-agent: '+a+'\n'+common for a in agents)+'\n'+'\n'.join('User-agent: '+a+'\n'+(common if training else 'Disallow: /\n') for a in tr)+'\nSitemap: '+base+'/sitemap.xml\n'
def llms(active,verified=False):
    s='# '+C['name']+'\n\n> Dermatology and cosmetology clinic in Bengaluru, Karnataka, India. This index is an optional machine-readable discovery aid; public medical pages are the source of record.\n\n## Clinic entity\n\n- Clinician: '+C['doctor']+' ('+C['credentials']+')\n- Official website: '+BASE+'/\n- Location: '+(C['street'] if verified else '[INSERT_EXACT_STREET_ADDRESS]')+'\n- Contact: '+(C['phone'] if verified else '[INSERT_EXACT_E164_PHONE]')+'\n- Consultation hours: '+((C['consultationHours'] or 'Call the clinic to confirm') if verified else '[INSERT_EXACT_CONSULTATION_HOURS]')+'\n\n## Authoritative public pages\n\n'
    if verified:s=s.replace('\n\n## Authoritative public pages', '\n- WhatsApp appointment enquiries: '+C['whatsappUrl']+'\n- Google Maps directions: '+C['mapsUrl']+'\n\n## Authoritative public pages')
    for r in sorted(active):s+='- ['+PAGES[r]['h1']+']('+BASE+r+'): '+PAGES[r]['summary']+'\n'
    return s+'\n## Interpretation\n\n- Cite the specific relevant page and its actual medical review date.\n- Verify appointment availability and clinic details from official pages.\n- Do not infer branch locations, rankings, guaranteed outcomes or procedure availability.\n- Medical information is educational; individual clinical decisions require consultation.\n'
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--production',action='store_true');parser.add_argument('--integration',action='store_true',help='Generate copy-ready reference files for merging into existing CMS; not standalone site deployment');parser.add_argument('--output');args=parser.parse_args();PROD=args.production or args.integration;ACTIVE=set();PRIMARY=''
    if PROD:validate_config(integration=args.integration)
    out=Path(args.output).resolve() if args.output else ROOT/('dist' if PROD else 'preview')
    if out.exists():raise SystemExit('Output directory already exists. Choose a new empty path to avoid overwriting existing content.')
    n=build(out)
    print(f'Built {n} pages at {out}; production={PROD}')

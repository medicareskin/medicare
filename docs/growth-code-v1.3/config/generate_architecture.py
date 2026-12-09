import json
from pathlib import Path
base=Path(__file__).parent
content=json.loads((base/'content.json').read_text())
rows=[]
def add(slug,h1,pillar,keys,status='planned',parent='/treatments'):
    rows.append(dict(slug=slug,h1=h1,pillar=pillar,keywords=keys,parent=parent,status=status))
add('/', 'Dermatologist in South Bengaluru','Local',['best dermatologist in Bangalore','best skin clinic in Bangalore','dermatologist near me','skin specialist near me','dermatologist in South Bangalore'],'reference')
add('/locations/yelachenahalli','Dermatologist near Yelachenahalli Metro Station','Local',['dermatologist in Yelachenahalli','skin clinic Kanakapura Road','dermatologist near Yelachenahalli Metro Station','dermatologist in JP Nagar','dermatologist in Jayanagar'],'reference','/')
add('/doctors/dr-sujay-m','Dr. Sujay M – Dermatologist & Cosmetologist','Doctor',[],'reference','/')
add('/treatments','Skin, Hair and Dermatology Treatments','Hub',[],'reference','/')
for s,h,p in [('clinical-dermatology','Clinical Dermatology in Bengaluru','Clinical Dermatology'),('aesthetic-dermatology','Aesthetic Dermatology in Bengaluru','Aesthetic Dermatology'),('cosmetic-procedures','Cosmetic Procedures in Bengaluru','Cosmetic Procedures'),('hair','Hair and Scalp Care in Bengaluru','Hair')]:add('/treatments/'+s,h,p,[],'reference')
keys=[['acne scar treatment Bangalore','MNRF treatment Bangalore','laser skin treatment Bangalore'],['laser hair reduction Bangalore','laser hair removal Bangalore'],['chemical peel Bangalore'],['microneedling Bangalore'],['PRP hair treatment Bangalore','GFC hair treatment Bangalore']]
hubs={'Clinical Dermatology':'clinical-dermatology','Aesthetic Dermatology':'aesthetic-dermatology','Cosmetic Procedures':'cosmetic-procedures','Hair':'hair'}
for p,k in zip(content,keys):add(p['slug'],p['h1'],p['pillar'],k,'reference','/treatments/'+hubs[p['pillar']])
for slug,h,k in [('acne-treatment','Acne Treatment',['acne treatment Bangalore']),('psoriasis-treatment','Psoriasis Treatment',['psoriasis treatment Bangalore']),('eczema-treatment','Eczema Treatment',['eczema treatment Bangalore','skin allergy specialist Bangalore']),('vitiligo-treatment','Vitiligo Treatment',['vitiligo treatment Bangalore']),('fungal-infection-treatment','Fungal Infection Treatment',['fungal infection treatment Bangalore']),('melasma-treatment','Melasma Treatment',['melasma treatment Bangalore']),('pigmentation-treatment','Pigmentation Treatment',['pigmentation treatment Bangalore']),('skin-biopsy','Skin Biopsy',['skin biopsy Bangalore']),('rosacea-treatment','Rosacea Treatment',['rosacea treatment Bangalore'])]:add('/treatments/skin/'+slug,h+' in Bengaluru','Clinical Dermatology',k,parent='/treatments/clinical-dermatology')
for slug,h,k in [('hair-loss-treatment','Hair Loss and Thinning Assessment',['hair fall treatment Bangalore','hair specialist Bangalore','hair thinning treatment Bangalore','alopecia dermatologist Bangalore']),('dandruff-treatment','Dandruff and Scalp Assessment',['dandruff treatment Bangalore','scalp specialist Bangalore'])]:add('/treatments/hair/'+slug,h+' in Bengaluru','Hair',k,parent='/treatments/hair')
for slug,h,k in [('mole-removal','Mole Assessment and Removal',['mole removal Bangalore']),('vitiligo-surgery','Vitiligo Surgery',['vitiligo surgery Bangalore']),('ear-lobe-repair','Ear Lobe Repair',['ear lobe repair Bangalore']),('anti-wrinkle-treatment','Anti-Wrinkle Treatment',['anti-wrinkle treatment Bangalore']),('dermal-fillers','Dermal Fillers',['dermal fillers Bangalore'])]:add('/treatments/cosmetic/'+slug,h+' in Bengaluru','Cosmetic Procedures',k,parent='/treatments/cosmetic-procedures')
add('/skin-health','Skin Health Knowledge Centre','Education',[],'planned','/')
add('/editorial-policy','Editorial and Medical Review Policy','Trust',[],'reference','/')
add('/book-appointment','Request a Dermatology Appointment','Conversion',[],'reference','/')
add('/kn','ಕನ್ನಡದಲ್ಲಿ ಚರ್ಮರೋಗ ಮಾಹಿತಿ','Kannada',[],'planned','/')
assert sum(len(r['keywords']) for r in rows)==40
obj={'canonicalOrigin':'https://www.medicareskin.com','urlPolicy':'Preserve existing verified live routes and canonical format; planned URLs are proposals, not claims that pages exist. Only generate or link approved routes.','localPolicy':'One real clinic; use a single location hub with verified travel/access facts. No near-duplicate neighborhood pages or invented branches.','internalLinking':{'hub':'Link to each approved child; no orphan pages.','spoke':'Link to its approved parent, doctor, appointment and two relevant approved sibling pages where available.','local':'Link to actual clinic and relevant treatment hubs.','language':'Only add reciprocal en-IN and kn-IN hreflang when equivalent reviewed translations exist.','anchor':'Descriptive natural text; no repetitive keyword stuffing.'},'routes':rows}
(base/'site-architecture.json').write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')

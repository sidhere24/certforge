import json, random
random.seed(42)
d=json.load(open('C:\\CertForge\\data\\inbox\\GCP-AGENTIC-ARCH.json'))
qs=d['questions']
for q in qs:
    c=q['c']
    if isinstance(c,int) and c==1:
        if random.random()<0.7:
            new_c = random.choice([0,2,3])
            r=q['r']
            r[1], r[new_c] = r[new_c], r[1]
            q['c']=new_c
json.dump(d, open('C:\\CertForge\\data\\inbox\\GCP-AGENTIC-ARCH.json','w'), indent=2, ensure_ascii=False)
qs=d['questions']
corr=[]
for q in qs:
    c=q['c']
    if isinstance(c,list):
        for i in c: corr.append(i)
    else: corr.append(c)
from collections import Counter
print('after fix:', Counter(corr))
print('slots:', len(corr))

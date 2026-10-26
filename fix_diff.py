import json
from collections import Counter
d=json.load(open('seed/courses/az-700.json'))
# Lists of (mi,li,qi) to modify by changing difficulty
modifications=[]
# First collect some level 2 -> 1 (10)
count=0
for mi,m in enumerate(d['modules']):
    for li,l in enumerate(m['lessons']):
        for qi,q in enumerate(l.get('questions',[])):
            if q['difficulty']==2 and count<10:
                modifications.append((mi,li,qi,1)); count+=1
# level 3 -> 4 (8)
count=0
for mi,m in enumerate(d['modules']):
    for li,l in enumerate(m['lessons']):
        for qi,q in enumerate(l.get('questions',[])):
            if q['difficulty']==3 and count<8:
                modifications.append((mi,li,qi,4)); count+=1
# level 3 -> 5 (2)
count=0
for mi,m in enumerate(d['modules']):
    for li,l in enumerate(m['lessons']):
        for qi,q in enumerate(l.get('questions',[])):
            if q['difficulty']==3 and count<2:
                modifications.append((mi,li,qi,5)); count+=1
for mi,li,qi,newd in modifications:
    d['modules'][mi]['lessons'][li]['questions'][qi]['difficulty']=newd
c=Counter(q['difficulty'] for m in d['modules'] for l in m['lessons'] for q in l.get('questions',[]))
print("Difficulty after:", dict(c))
with open('seed/courses/az-700.json','w') as f:
    json.dump(d,f,indent=2,ensure_ascii=False)

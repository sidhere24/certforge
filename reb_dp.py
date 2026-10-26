import json
from collections import Counter
d=json.load(open('seed/courses/dp-420.json'))
# Gather all questions with correct==2
targets=[]
for mi,m in enumerate(d['modules']):
    for li,l in enumerate(m['lessons']):
        for qi,q in enumerate(l['questions']):
            if q['correct']==2:
                targets.append((mi,li,qi,q))
# Move 20 to 0, 20 to 1, 17 to 3
moves={0:20,1:20,3:17}
idx=0
for to,n in moves.items():
    for _ in range(n):
        if idx>=len(targets): break
        mi,li,qi,q=targets[idx]; idx+=1
        opts=list(q['options']); reasons=list(q['optionReasons'])
        opts[2], opts[to]=opts[to], opts[2]
        reasons[2], reasons[to]=reasons[to], reasons[2]
        q['options']=opts; q['optionReasons']=reasons; q['correct']=to
# Verify
c=Counter()
for m in d['modules']:
    for l in m['lessons']:
        for q in l['questions']: c[q['correct']]+=1
print("After rebalance:", dict(c))
with open('seed/courses/dp-420.json','w') as f: json.dump(d,f,indent=2,ensure_ascii=False)

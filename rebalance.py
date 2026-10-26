import json
from collections import Counter
d=json.load(open('seed/courses/az-700.json'))
# Gather all with correct 0
targets=[]
for mi,m in enumerate(d['modules']):
    for li,l in enumerate(m['lessons']):
        for qi,q in enumerate(l.get('questions',[])):
            if q['correct']==0:
                targets.append((mi,li,qi,q))
# Move 20 to 1, 17 to 2, 13 to 3 randomly by selecting first
moves = {1:20, 2:17, 3:13}
idx=0
for to, n in moves.items():
    for _ in range(n):
        if idx >= len(targets): break
        mi,li,qi,q = targets[idx]; idx+=1
        opts=list(q['options']); reasons=list(q['optionReasons'])
        # swap option 0 with option 'to'
        opts[0], opts[to] = opts[to], opts[0]
        reasons[0], reasons[to] = reasons[to], reasons[0]
        q['options']=opts; q['optionReasons']=reasons; q['correct']=to
# Verify
c=Counter()
for m in d['modules']:
    for l in m['lessons']:
        for q in l.get('questions',[]):
            c[q['correct']]+=1
print("After rebalance:", dict(c), "total", sum(c.values()))
diff=Counter(q['difficulty'] for m in d['modules'] for l in m['lessons'] for q in l.get('questions',[]))
print("Diff:", dict(diff))
with open('seed/courses/az-700.json','w') as f:
    json.dump(d,f,indent=2,ensure_ascii=False)

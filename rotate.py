import json
path='C:/CertForge/data/inbox/CKAD.json'
with open(path) as f: data=json.load(f)

def rotate(q, target):
    old = q['c']
    if isinstance(old, list) or old==target: return
    q['o'][old], q['o'][target] = q['o'][target], q['o'][old]
    q['r'][old], q['r'][target] = q['r'][target], q['r'][old]
    for i,r in enumerate(q['r']):
        if i==target:
            if not r.startswith('Correct:'):
                # try to fix
                if ': ' in r:
                    q['r'][i] = 'Correct: ' + r.split(': ',1)[1]
                else:
                    q['r'][i] = 'Correct: ' + r
        else:
            if not r.startswith('Wrong:'):
                if ': ' in r:
                    q['r'][i] = 'Wrong: ' + r.split(': ',1)[1]
                else:
                    q['r'][i] = 'Wrong: ' + r
    q['c'] = target

items = [q for q in data['questions'] if isinstance(q['c'],int) and q['c']==1]
for idx,q in enumerate(items[:10]):
    target = [0,2,3,0,2,3,0,2,3,0][idx]
    rotate(q, target)

with open(path,'w') as f: json.dump(data,f,indent=2,ensure_ascii=False)
with open(path) as f: data=json.load(f)
from collections import Counter
keys=Counter(str(q['c']) for q in data['questions'])
print('Spread:', dict(keys))
bad=0
for q in data['questions']:
    for i,r in enumerate(q['r']):
        is_corr = (isinstance(q['c'],int) and i==q['c']) or (isinstance(q['c'],list) and i in q['c'])
        pref = 'Correct:' if is_corr else 'Wrong:'
        if not r.startswith(pref):
            bad+=1
            print('BAD', q['k'], i, r[:20])
print('Bad prefixes:', bad)

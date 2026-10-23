import json
with open('C:/CertForge/data/inbox/ITIL5-FDN.json') as f:
    data = json.load(f)
qs = data['questions']
for i,q in enumerate(qs):
    if isinstance(q['c'], int) and q['c'] == 1:
        print(i+1, q['k'])
        o = q['o']
        r = q['r']
        o[1], o[3] = o[3], o[1]
        r[1], r[3] = r[3], r[1]
        q['c'] = 3
        print('Fixed', q['k'], 'to 3')
with open('C:/CertForge/data/inbox/ITIL5-FDN.json', 'w') as f:
    json.dump(data, f, indent=2)

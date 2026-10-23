import json
with open('C:/CertForge/data/inbox/ITIL5-FDN.json') as f:
    data = json.load(f)
qs = data['questions']
for i,q in enumerate(qs):
    if isinstance(q['c'], int) and q['c'] == 1:
        print('Found at index', i, q['k'])
        o = q['o']
        r = q['r']
        o[1], o[2] = o[2], o[1]
        r[1], r[2] = r[2], r[1]
        q['c'] = 2
with open('C:/CertForge/data/inbox/ITIL5-FDN.json', 'w') as f:
    json.dump(data, f, indent=2)
print('Fixed.')

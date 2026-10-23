import json
with open('C:/CertForge/data/inbox/ITIL5-FDN.json') as f:
    data = json.load(f)
qs = data['questions']
for i,q in enumerate(qs):
    if isinstance(q['c'], int) and q['c'] == 1:
        print(i+1, q['k'], 'c=', q['c'])
        # Swap index 1 and 2 to make it c=2? Actually swap with 2 to make it 2, or swap with 0 to make 0.
        # Let's swap with index 2 (so new c=2) to balance.
        o = q['o']
        r = q['r']
        o[1], o[2] = o[2], o[1]
        r[1], r[2] = r[2], r[1]
        q['c'] = 2
with open('C:/CertForge/data/inbox/ITIL5-FDN.json', 'w') as f:
    json.dump(data, f, indent=2)
print('Fixed remaining.')

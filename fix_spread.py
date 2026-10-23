import json
with open(r'C:\CertForge\data\inbox\ISC2-CSSLP.json') as f:
    data = json.load(f)

changes = {
    1: 2,
    3: 3,
    4: 0,
    13: 3,
    16: 2,
    18: 0,
    20: 3,
    22: 0,
    23: 2,
    25: 3,
}

for idx, new_c in changes.items():
    q = data['questions'][idx]
    o = q['o']
    r = q['r']
    # Swap the option text and reason between index 1 and new_c
    o[1], o[new_c] = o[new_c], o[1]
    r[1], r[new_c] = r[new_c], r[1]
    q['c'] = new_c

with open(r'C:\CertForge\data\inbox\ISC2-CSSLP.json', 'w') as f:
    json.dump(data, f, indent=2)
print('Done', len(changes))

import json
with open(r'C:\CertForge\data\inbox\PE-PRINCE2-PRAC.json') as f:
    data = json.load(f)
# Find indices of questions with c == 1
ones = [i for i, q in enumerate(data['questions']) if q['c'] == 1]
print('Questions with c=1:', len(ones), 'at indices', ones[:20])
# Convert first 7 to c=2 by swapping option 1 and 2, and reasons 1 and 2, and explanation tweak
for idx in ones[:7]:
    q = data['questions'][idx]
    # swap options 1 and 2
    q['o'][1], q['o'][2] = q['o'][2], q['o'][1]
    # swap reasons
    q['r'][1], q['r'][2] = q['r'][2], q['r'][1]
    # swap correct label in reasons (Correct: becomes Wrong:, Wrong: becomes Correct:)
    # Actually the correct reason is at index 1 originally; after swap, index 2 holds the correct reason text
    # But the text says "Correct:" at index 1 and "Wrong:" at index 2. After swap, index 2 has "Correct:"
    # That's fine - the array just needs the right text at the right index.
    # Update c
    q['c'] = 2
# Convert next 7 to c=3 by swapping option 1 and 3
for idx in ones[7:14]:
    q = data['questions'][idx]
    q['o'][1], q['o'][3] = q['o'][3], q['o'][1]
    q['r'][1], q['r'][3] = q['r'][3], q['r'][1]
    q['c'] = 3
# Convert next 3 to c=0 by swapping option 1 and 0
for idx in ones[14:17]:
    q = data['questions'][idx]
    q['o'][0], q['o'][1] = q['o'][1], q['o'][0]
    q['r'][0], q['r'][1] = q['r'][1], q['r'][0]
    q['c'] = 0
with open(r'C:\CertForge\data\inbox\PE-PRINCE2-PRAC.json', 'w') as f:
    json.dump(data, f, indent=2)
count = {}
for q in data['questions']:
    k = str(q['c'])
    count[k] = count.get(k, 0) + 1
print('New spread:', count)

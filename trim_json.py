import json
with open(r'C:\CertForge\data\inbox\PE-PRINCE2-PRAC.json') as f:
    data = json.load(f)
if len(data['questions']) > 40:
    data['questions'] = data['questions'][:40]
with open(r'C:\CertForge\data\inbox\PE-PRINCE2-PRAC.json', 'w') as f:
    json.dump(data, f, indent=2)
print('Trimmed to', len(data['questions']))

with open('add_unique_dp.py') as f: lines=f.read().splitlines()
lines[66] = 'qtot=sum(len(l["questions"]) for m in d["modules"] for l in m["lessons"])'
with open('add_unique_dp.py','w') as f: f.write('\n'.join(lines) + '\n')
print('rewrote line 67')

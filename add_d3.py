import json

with open(r'C:\CertForge\data\inbox\PMP.json') as f:
    data = json.load(f)

qs = data['questions']
# Find and remove two questions: one d1s2 (index 1 maybe) and one d2s1 or d2s2 to keep balance
# Let's just remove the first d1s2 question (the second overall) and the first d2s2 question
new_qs = []
removed_lessons = set()
count = 0
for q in qs:
    if q['k'] == 'PMP-d1s2' and count == 0:
        count += 1
        continue  # remove one d1s2
    if q['k'] == 'PMP-d2s2' and len([x for x in new_qs if x['k'] == 'PMP-d2s2']) == 0:
        # We want to keep at least 2 for d2s2; let's remove the extra
        # Actually let's just remove the last d2s2 question (there are 3)
        pass
    # Let's instead just remove the last two questions that are not d3s4 or d3s5
    new_qs.append(q)

# Actually, a simpler approach: let's just replace the last 2 questions with d3s4 and d3s5
new_qs = qs[:-2]

# Add d3s4 question (single response)
d3s4_q = {
    "k": "PMP-d3s4",
    "p": "Your team has identified that a supplier's security certificate will lapse in three weeks. Nobody has asked the supplier about renewal, and the certificate is needed for the test environment. What is the correct first action?",
    "o": [
        "Raise the risk in the register and ask the supplier for confirmation of the renewal plan, with a clear deadline",
        "Wait for the supplier to notify the team, since the supplier owns the certificate and its renewal",
        "Move the test environment to a different supplier immediately to avoid any dependence on the certificate",
        "Record the risk but assume the renewal will happen, since the supplier has renewed before"
    ],
    "c": 0,
    "d": 4,
    "e": "A risk that has been identified needs a response action with a clear deadline and confirmation. Waiting, assuming, or switching suppliers without assessing the impact ignores the risk and removes the chance to manage it before it becomes an issue.",
    "r": [
        "Correct: Raising the risk with a confirmation request and a deadline is the active management PMI requires.",
        "Wrong: Waiting for the supplier removes the project's ability to confirm and respond before the lapse.",
        "Wrong: Switching suppliers without assessing the impact creates a new dependency and may not solve the timeline.",
        "Wrong: Assuming renewal ignores the risk and removes the confirmation that the response requires."
    ],
    "s": "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/pmp/pmp-examination-content-outline.pdf?rev=b8e1618215b74dfc926f5b406567f072"
}

# Add d3s5 question (multi-response to reach 5 multi-response items?) We have 4 multi. Let's make this single.
d3s5_q = {
    "k": "PMP-d3s5",
    "p": "Your retrospective produced twelve improvement ideas. Two would change the organisation's project template, which is outside the team's authority, and ten are within the sprint. The team wants to act on all twelve at once. What is the best approach?",
    "o": [
        "Act on the ten ideas within the sprint and escalate the two template changes through the governance route",
        "Implement all twelve ideas immediately, since the retrospective produces a commitment to improve",
        "Select only the two template changes, since organisational improvement has a larger impact than sprint changes",
        "Record all twelve in the improvement log but take no action until the next retrospective confirms which are most important"
    ],
    "c": 0,
    "d": 2,
    "e": "Improvement ideas must be acted on within the team's authority, and those outside it must be escalated properly. Acting on all twelve at once exceeds authority and spreads the team's capacity; selecting only the larger changes ignores the immediate sprint work.",
    "r": [
        "Correct: Acting on what the team controls and escalating what it does not is how continuous improvement is managed.",
        "Wrong: Acting on all twelve exceeds the team's authority over the organisational template and dilutes the sprint response.",
        "Wrong: Selecting only the larger changes ignores the ten sprint-level improvements the team can make immediately.",
        "Wrong: Recording without action breaks the feedback loop and teaches the team that improvement ideas are decorative."
    ],
    "s": "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/pmp/pmp-examination-content-outline.pdf?rev=b8e1618215b74dfc926f5b406567f072"
}

new_qs.extend([d3s4_q, d3s5_q])

# Verify 40
print('Count:', len(new_qs))
# Check multi count
multi = [q for q in new_qs if isinstance(q['c'], list)]
print('Multi:', len(multi))
# Check lesson coverage
keys = [q['k'] for q in new_qs]
from collections import Counter
print('Lessons:', sorted(set(keys)))
print('Per lesson:', dict(Counter(keys)))
# Check single spread
single = [q['c'] for q in new_qs if isinstance(q['c'], int)]
print('Single spread:', dict(Counter(single)))
print('Max %:', max(Counter(single).values())/len(single)*100)

final = {"exam":"PMP","slug":"pmi-project-management-professional","questions":new_qs}
with open(r'C:\CertForge\data\inbox\PMP.json', "w") as f:
    json.dump(final, f, indent=2, ensure_ascii=False)

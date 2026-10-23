import json
with open(r'C:\CertForge\data\inbox\PE-PRINCE2-PRAC.json') as f:
    data = json.load(f)
# Find first d4s2 question and remove it
new_questions = []
removed_d4s2 = False
for q in data['questions']:
    if not removed_d4s2 and q['k'] == 'PE-PRINCE2-PRAC-d4s2':
        removed_d4s2 = True
        continue
    new_questions.append(q)
# Add a new d4s4 question
new_q = {
    "k": "PE-PRINCE2-PRAC-d4s4",
    "p": "A project manager asks whether the stage plan inherited from the previous manager can be used as it is for the current stage. The stage has different products, a different supplier and a different tailored reporting cycle. What is the best judgement?",
    "o": [
        "Yes, because the stage plan is a standard product of the plans practice and does not change with the stage content",
        "It can be used only if it matches the products, the tolerances and the tailored approach of this stage and this project",
        "No, because the stage plan has to be written by the current project manager rather than inherited",
        "Yes, because a previous manager's plan will have been approved by the board and remains valid"
    ],
    "c": 1,
    "d": 3,
    "e": "The plan is analysed against the stage's products, the tolerances and the tailoring agreed for this project. A plan inherited from elsewhere may be sound in itself but wrong for the stage's actual content or the project's environment.",
    "r": [
        "Wrong: The plan is a product that has to suit the stage it is being used for, and the standard form does not remove that requirement.",
        "Correct: The analysis checks the products, the tolerances and the tailoring, which is what the practitioner outcome asks for.",
        "Wrong: Who wrote the plan is not the test; the test is whether it fits this stage and this project's context, and that is the point of it.",
        "Wrong: A board-approved plan for a different stage does not automatically apply to a stage with different products and a different supplier."
    ],
    "s": "https://info.metier.no/hubfs/Premiuminnhold/PRINCE2-syllabus.pdf"
}
new_questions.append(new_q)
data['questions'] = new_questions
with open(r'C:\CertForge\data\inbox\PE-PRINCE2-PRAC.json', 'w') as f:
    json.dump(data, f, indent=2)
print('Fixed. Questions:', len(data['questions']))
keys = sorted(set(q['k'] for q in data['questions']))
print('Lessons:', len(keys))
print('Keys:', keys)

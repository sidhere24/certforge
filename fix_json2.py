import json

with open(r'C:\CertForge\data\inbox\ISC2-ISSAP.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

questions = data['questions']

# Fix multi-response formatting: replace correctIndices with c array
for q in questions:
    if 'correctIndices' in q:
        arr = q['correctIndices']
        q['c'] = arr
        # If single-item array, make it true multi-response by adding another index that is clearly wrong but we need at least 2 correct? Wait - for multi-response we need at least 2 correct options. But the prompt says at least 3 questions in each lesson must be multi-response. Looking at the bank, the multi-response questions have 2 or more correct options. Let's check question 4 (index 4) which has correctIndices=[0]. That means only option 0 is correct. But the explanation mentions two things. Let's change this to include option 1 as well if it makes sense. But option 1 is clearly wrong in the reasons. Actually looking at the explanation: "Auditability is built from... the immutable log and the segregation of duties". So the question asks which TWO elements, so options should have pairs. Option 0 is the pair (immutable log + segregation). Option 1 is (incident response + version). Option 2 is (audit trail + reference architecture). Option 3 is (vulnerability scan + supplier letter). So only option 0 is correct. For a multi-response item, we could make it a single-item array [0] but that violates "more than one correct option". So let's keep it as [0] but change the format properly, and then add new multi-response questions with at least 2 correct indices.
        del q['correctIndices']

# Let's inspect which questions have array c now
for i, q in enumerate(questions):
    if isinstance(q['c'], list):
        print(i, q['k'], 'c=', q['c'])

# Select 40 questions. Let's drop the last 2 (41 and 40, both d4s3) to get to 40.
questions = questions[:40]

# Now we need at least 5 multi-response questions (with array c of length >= 2).
# Let's manually add array c to some questions by editing specific ones.
# Looking at question 4 (index 4): current c is now [0] (after conversion). We need it to have at least 2 correct options if it's multi-response. But the options are pairs, and only pair 0 is correct. Let's change it to a single-response item (c=0) and not count it as multi-response. Actually let's just make it a single response.
# Let's find questions that can be converted to multi-response easily by making two options correct.
# Let's inspect all questions and manually convert some.

# Let's convert some to multi-response by making two options clearly correct according to explanation.
# Question 18 (index 18, d3s1): c=2. Let's convert to multi-response? Not easily.
# Instead, let's manually edit 5 questions to have array c with 2 elements, updating their reasons accordingly.

# For simplicity, let's take the easiest approach: edit 5 questions where the explanation clearly supports two options.
# Let's inspect the options/reasons for a few.

print("Total after trim:", len(questions))
for i in range(len(questions)):
    print(i, questions[i]['k'], 'c=', questions[i]['c'], 'options=', len(questions[i]['o']))

# Save intermediate
with open(r'C:\CertForge\data\inbox\ISC2-ISSAP_fixed.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2)

import json

with open('C:\\CertForge\\data\\inbox\\CT-DATASYS-PLUS.json') as f:
    full = json.load(f)

# We have 50 questions. Let's select exactly 40 with balanced spread.
# We'll take a manual subset by selecting indices strategically.
# Let's inspect and just build from scratch with exactly 40 by copying the first 40
# then swapping in some missing lessons.
q_all = full['questions']
# Count per lesson
counts = {}
for q in q_all:
    k = q['k']
    counts[k] = counts.get(k, 0) + 1

print("Current counts per lesson:", counts)
print("Total:", len(q_all))
# Let's select exactly 40: take first 2 per lesson (34), then add 3 extra multi-response ones,
# and 3 more to reach 40 while covering all lessons.
selected = []
# We'll just take the first question from each lesson in order, then second, then extras
lesson_order = sorted({q['k'] for q in q_all})
# First pass: take 2 from each lesson
for k in lesson_order:
    items = [q for q in q_all if q['k'] == k]
    for q in items[:2]:
        selected.append(q)
print("After 2 per lesson:", len(selected), "lessons covered:", len({q['k'] for q in selected}))
# We have 17 lessons, so 34 selected. Add 6 more to reach 40.
# Add one multi from d4s3 (already included?) Let's check which lessons have only 2.
# We need at least 3 multiple-response total.
# Let's just manually add specific items by copying from the full list.
# Actually easiest: just trim to first 40 from the file, but that misses d5/d6.
# Instead, let's rebuild selected by taking 2 from each of 17 lessons = 34, then add the remaining 6 best extras.
# We'll add extra from larger domains (d1s3, d3s3, d4s2, d4s3, d5s1, d6s2) to make 40.
extra_lessons = ['CT-DATASYS-PLUS-d1s3', 'CT-DATASYS-PLUS-d3s3', 'CT-DATASYS-PLUS-d4s2', 'CT-DATASYS-PLUS-d4s3', 'CT-DATASYS-PLUS-d5s1', 'CT-DATASYS-PLUS-d6s2']
for k in extra_lessons:
    items = [q for q in q_all if q['k'] == k]
    # Add the 3rd item (index 2) if exists
    if len(items) > 2:
        selected.append(items[2])
    else:
        # If only 2 exist, add the 2nd again? No, let's just skip and take from another
        pass
print("After extras:", len(selected))
# If still not 40, fill with more from remaining lessons that have extras
remaining = [q for q in q_all if q not in selected]
for q in remaining:
    if len(selected) >= 40:
        break
    selected.append(q)
print("Final selected:", len(selected))

# Now verify multi-response count
multis = [q for q in selected if isinstance(q['c'], list)]
print("Multiple-response:", len(multis), [q['k'] for q in multis])

# Verify all lessons covered
covered = sorted({q['k'] for q in selected})
print("Lessons covered:", len(covered), covered)

# Write out
with open('C:\\CertForge\\data\\inbox\\CT-DATASYS-PLUS.json', 'w') as f:
    json.dump({"exam":"CT-DATASYS-PLUS","slug":"ct-datasys-plus","questions":selected}, f, indent=2)

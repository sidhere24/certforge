# Probes that apply to every builder

## The vendor's blueprint is in a PDF more often than not

Half the vendors put the exam outline in a PDF linked from the certification
page, and the page itself is a summary. The PDF is the authority: it lists
every objective and the weight of each domain. Fetch the PDF, and if the text
does not come out, fetch it and read it locally.

## A certification page that renders with JavaScript gives you nothing

Cisco's Learning Network exam-topics pages, and some others, are rendered
client-side. A plain fetch returns the page shell with no content in it. The
PDF linked from that page, or the vendor's own product documentation, is what
works. Check what you actually got before you build from it.

## "New exam version" pages are frequently the authority

When a vendor updates an exam, the new study guide often says so on its first
page, and the old one 404s. Search for the guide by name as well as by code.

## Write the contract before you write the bank

The contract is the blueprint of record. A bank built against a remembered
blueprint is a bank built against the wrong one - and nothing else in the
pipeline will notice.

## The reason arrays and the options are position-aligned

A reason belongs to the option it sits beside. If the reasons are written in
a different order from the options, the learner is told the wrong thing while
believing they read it carefully, and the validator does not always catch it.
Write the reason next to the option, in the same pass.

## Every term a lesson uses is defined in that lesson

The teaching check looks for a bold run with the term followed by a dash or a
colon, inside the lesson. "DNS" used in a lesson with no definition of DNS
fails the gate.

## The answer key has to be spread

A key with 74% of the answers in slot one is a quiz a learner passes by
always choosing the first option. Spread it, and check it.

## A hand-written date is not a formatted date

The check that flags a hardcoded date format is looking at the storage keys
and the rendering. A date that is only ever shown to a learner should be
formatted with Intl, not sliced out of an ISO string.

## The item count a vendor publishes may be a range

"Maximum of 90" and "100 to 125 items" are both ranges. Record the number
that the mock should hold - the floor - and say in the contract that it is a
range. A bank that claims a precise number the vendor never published is a
claim nobody can check.

# EC-Council

## The blueprint PDF on the site may be the previous version's

EC-Council keeps older exam blueprints downloadable, and the file for the
retired version is the one a search finds first. The certification page
carries the current version's domains and weights; the PDF in the search
result is not always the same version. Check the version on the PDF against
the version on the certification page before building from it.

## The certification page is rendered with JavaScript

The text of the page does not come through a plain fetch, but the exam
details - the domains and their weights, the item count, the duration - are
in the raw HTML. Search the raw HTML rather than trusting the rendered text.

## CEH v13 moved the domains

v13 has nine domains, and the weight of each is published: Information
Security and Ethical Hacking Overview 6%, Reconnaissance techniques 17%,
System hacking phases and attack techniques 15%, Network and perimeter
hacking 24%, Web application hacking 14%, Wireless network hacking 5%, Mobile
platform, IoT, and OT hacking 10%, Cloud computing 5%, Cryptography 5%. The
weights sum to 101% because each is rounded.

## No pass mark is published

EC-Council publishes no passing score for the CEH, so the contract records
none and the verdict uses the reference mark.

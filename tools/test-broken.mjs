const COMPLETE = /[.!?:;)"']\s*$/;
const s = 'Wrong: chooses Storage for this workload, the wrong service or scope, so it fails the stated availability goal.';
console.log('ends with a full stop:', COMPLETE.test(s));
console.log('ends with a comma     :', /,\s*$/.test(s));
const last = s.split(/\s+/).pop().replace(/[^a-z]/gi, '').toLowerCase();
console.log('last word             :', last);
const dangling = ['and', 'or', 'the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'with', 'by', 'that', 'which', 'from', 'is', 'are', 'as', 'this', 'it', 'its', 'not', 'but', 'without', 'under', 'over', 'between', 'via', 'using', 'local', 'official', 'consistency', 'cost', 'instance', 'availability'];
console.log('in the dangling list  :', dangling.includes(last));

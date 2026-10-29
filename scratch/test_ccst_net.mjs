import fs from 'node:fs';

const c = JSON.parse(fs.readFileSync('seed/courses/ccst-net.json', 'utf8'));

const replacements = [
  {
    orig: "Which of the following organizations publish open standards used in the TCP/IP protocol suite?",
    repl: "A network engineering intern is reviewing open networking governance and documentation. Which international standards organization publishes the core open RFC standards defining the TCP/IP protocol suite?"
  },
  {
    orig: "Which of the following protocols operate at the Network layer (Layer 3) of the OSI model?",
    repl: "A network technician is configuring routing and logical addressing between enterprise branches. Which of the following protocols operates at the Network layer (Layer 3) of the OSI model to deliver packets across networks?"
  },
  {
    orig: "Which of the following are functions of the Transport layer (Layer 4) in the OSI model?",
    repl: "During an application performance audit, an engineer reviews how data streams are segmented, flow-controlled, and multiplexed between host sockets. Which function is performed by the Transport layer (Layer 4) of the OSI model?"
  },
  {
    orig: "Which protocol provides reliable, ordered delivery with acknowledgements and retransmission?",
    repl: "An enterprise financial application requires a transport protocol that establishes virtual stateful connections and guarantees ordered packet delivery, sequence tracking, and automatic retransmission. Which protocol must be used?"
  },
  {
    orig: "Which statements about a mesh topology are true?",
    repl: "A network architect is designing a mission-critical datacenter WAN connecting core routing locations with redundant physical circuits. Which statement accurately reflects the characteristics of a full mesh network topology?"
  }
];

let replaced = 0;
for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      for (const r of replacements) {
        if (q.prompt.trim() === r.orig.trim()) {
          q.prompt = r.repl;
          replaced++;
        }
      }
    }
  }
}

fs.writeFileSync('seed/courses/ccst-net.json', JSON.stringify(c, null, 2), 'utf8');
console.log(`Replaced ${replaced} prompts in ccst-net.json`);

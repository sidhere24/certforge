// Original scenario items for five ITIL5-FDN lessons, written from the
// published lesson content in seed/courses/itil5-fdn.json. No item reproduces
// an existing lesson or bank question. Shape: prompt, options[4], correct (0-3),
// difficulty 2-3, explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes
// are stripped at seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "ITIL5-FDN-d6s2": [
    {
      "prompt": "A steering committee is comparing vendor shortlists and calling the shortlist \"the ITIL AI Capability Model\". What does the model actually do?",
      "options": [
        "It is the catalogue of six AI products the organization should buy.",
        "It replaces AI governance for organizations that buy market-leading tools.",
        "It assesses where the organization stands across the six capabilities that influence AI adoption and use.",
        "It lists the AI use cases that regulation permits."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The ITIL AI Capability Model is an assessment of where the organization stands across the six capabilities that influence AI adoption and use; it is not a product catalogue and it does not replace AI governance.",
      "optionReasons": [
        "Wrong: the model assesses capability; it is not a list of products to buy.",
        "Wrong: it does not replace AI governance; accountability for AI stays with the organization.",
        "Correct: the model is a capability assessment, not a product catalogue.",
        "Wrong: permitted use cases are a compliance matter, not what the model assesses."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "The capability assessment is done and the board now wants the governance approach that fits this organization's context, needs and risk. Which model answers that question?",
      "options": [
        "The ITIL AI Governance Improvement Model.",
        "The ITIL AI Capability Model.",
        "The ITIL Product and Service Lifecycle Model.",
        "The four dimensions of product and service management."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The Capability Model assesses where the organization stands; the AI Governance Improvement Model determines the right governance approach for a given context, need and risk — the two models answer different questions.",
      "optionReasons": [
        "Correct: the improvement model decides the governance approach for the organization's context, need and risk.",
        "Wrong: the capability model assesses current standing; it does not pick the governance approach.",
        "Wrong: the lifecycle model describes how work flows, not AI governance selection.",
        "Wrong: the four dimensions give context; they do not select an AI governance approach."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "An AI system declines loan applications and affected customers ask how those decisions were reached. Which area of AI governance is being tested?",
      "options": [
        "Oversight.",
        "Transparency.",
        "Accountability.",
        "Trust."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "AI governance covers oversight, accountability, transparency, risk management, trust and ethical safeguards. Being able to explain how a decision was reached is transparency.",
      "optionReasons": [
        "Wrong: oversight is supervision of the AI-enabled work, not the duty to explain decisions.",
        "Correct: transparency is the ability to explain how a decision was reached.",
        "Wrong: accountability is about answerability for outcomes, not explaining individual decisions.",
        "Wrong: trust is an outcome governance supports, not the explanation itself."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "An organization creates a separate AI department and treats AI as something that sits outside its everyday practices. Which statement reflects the framework's AI-native design position?",
      "options": [
        "AI should run as a separate department reporting to the CIO.",
        "AI only belongs in the build and operate activities of the lifecycle.",
        "AI governance starts only after the models are in production.",
        "AI is integrated into practices, value streams, roles and ways of working by design."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "ITIL is AI-native by design: practices, value streams, roles and ways of working are structured so AI integrates naturally, and accountability for the result stays with the organization.",
      "optionReasons": [
        "Wrong: a separate AI department contradicts the AI-native idea of integration into existing ways of working.",
        "Wrong: AI can assist across all lifecycle activities, not just build and operate.",
        "Wrong: governance applies before and during production, not only afterward.",
        "Correct: AI-native design integrates AI into practices, value streams, roles and ways of working."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "An AI initiative raises revenue and ties to an objective, but it breaches a regulation. Does it meet the stated purpose of AI governance?",
      "options": [
        "No. AI initiatives must align with business objectives, manage risk, comply with regulation and deliver value.",
        "Yes, because revenue proves value and the objective is set.",
        "Yes, provided the board accepts the regulatory risk.",
        "No, unless the initiative is stopped before the regulator finds out."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The purpose of AI governance is that AI initiatives align with business objectives, manage risk effectively, comply with relevant regulation and deliver value. Breaching any one criterion means the purpose is not met.",
      "optionReasons": [
        "Correct: compliance with relevant regulation is one of the four stated purposes, so a breach means the purpose is not met.",
        "Wrong: revenue and an objective address only value and alignment; risk management and compliance are also required.",
        "Wrong: accepting risk does not remove the requirement to comply with regulation.",
        "Wrong: the test is whether the initiative meets the purpose, not whether it stays hidden."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "A provider licenses an AI decision-support tool and proposes to name the tool as accountable owner in its governance register. Which position does the framework support?",
      "options": [
        "The tool's vendor is accountable because it built the model.",
        "The organization remains accountable; the tool does not take responsibility for AI-assisted decisions.",
        "The consumer is accountable because they act on the recommendation.",
        "Accountability passes to whoever clicks 'accept' on the tool's output."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Responsibility for an AI-assisted decision does not move to the tool. The organization remains accountable, and governance arrangements have to make that accountability real in day-to-day work.",
      "optionReasons": [
        "Wrong: the vendor made the tool, but answerability for outcomes stays with the using organization.",
        "Correct: accountability for AI-assisted decisions stays with the organization, not the tool.",
        "Wrong: the consumer's actions do not determine organizational accountability for the decision.",
        "Wrong: clicking accept does not transfer accountability out of the organization."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "A governance review of AI-enabled work looks only at the models themselves. What does the guidance say governance must also cover?",
      "options": [
        "Only model performance and accuracy metrics.",
        "Only procurement of AI tools and licences.",
        "How the organization connects AI to real activities: prioritizing and delivering change, and managing products and services, with oversight, accountability, trust and risk management.",
        "Only the regulatory filings for each model."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "AI governance extends to how organizations connect AI to real activities, including prioritizing and delivering change and managing products and services, embedding oversight, accountability, trust and risk management across AI-enabled work.",
      "optionReasons": [
        "Wrong: model metrics are part of the picture, but governance reaches beyond the model itself.",
        "Wrong: procurement is a supporting activity, not the full scope of AI governance.",
        "Correct: governance extends to real-world activity such as change delivery and product and service management.",
        "Wrong: regulatory filings are one compliance task, not the whole of AI governance."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "An AI tool used to screen job applications starts reproducing historical hiring bias. Which element of AI governance does this concern?",
      "options": [
        "Trust alone, because candidates will lose confidence.",
        "Transparency alone, because the reasons must be published.",
        "Risk management alone, because legal exposure must be logged.",
        "Ethical safeguards, as part of oversight, accountability, transparency, risk management and trust across AI-enabled work."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "AI governance covers oversight, accountability, transparency, risk management, trust and ethical safeguards across AI-enabled products, services, operations, decision-making and workflows. Bias in screening is an ethical-safeguards concern within that set.",
      "optionReasons": [
        "Wrong: trust is affected, but the root concern is the ethical-safeguards gap, not trust in isolation.",
        "Wrong: transparency may be part of the fix, but publishing reasons is not the whole issue.",
        "Wrong: legal risk is only one facet; ethical safeguards address the bias itself.",
        "Correct: ethical safeguards are one of the named areas of AI governance, alongside oversight, accountability, transparency, risk management and trust."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
  ],
  "ITIL5-FDN-d2s1": [
    {
      "prompt": "A finance team automates invoice approvals in software but still has people handle exceptions by hand. Which pairing matches the framework's dimensions?",
      "options": [
        "The software is information and technology; the exception handling is organizations and people.",
        "The software is value streams and processes; the exception handling is partners and suppliers.",
        "The software is organizations and people; the exception handling is information and technology.",
        "Both are partners and suppliers, because invoices come from suppliers."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Information and technology covers the technology, platforms, automation and data that enable products and services. Organizations and people covers structure, culture, roles, skills and ways of working, including the people who use them.",
      "optionReasons": [
        "Correct: automation is information and technology; the way people handle exceptions is organizations and people.",
        "Wrong: the software is not the value stream itself, and exception handling is not a supplier relationship.",
        "Wrong: this swaps the two dimensions.",
        "Wrong: suppliers sending invoices does not make the internal process a partners-and-suppliers matter."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A provider signs a contract with a cloud vendor, including service levels, for a platform that contributes to its service. Which dimension covers the relationship and the agreement?",
      "options": [
        "Information and technology, because the platform is technology.",
        "Partners and suppliers, because it covers contributing organizations and their agreements.",
        "Organizations and people, because people signed the contract.",
        "Value streams and processes, because the platform is part of the flow."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Partners and suppliers covers the relationships with the organizations and individuals that contribute to delivering products and services, including the agreements and the ecosystem around them.",
      "optionReasons": [
        "Wrong: the platform is technology, but the relationship and agreement belong to partners and suppliers.",
        "Correct: partners and suppliers covers contributing organizations and the agreements around them.",
        "Wrong: people signing is incidental; the dimension is the organizational relationship.",
        "Wrong: using the platform in a flow does not make the vendor relationship a value-streams question."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A team defines the measures used to judge performance of its request-fulfilment flow and the interfaces between the teams involved. Which dimension is this?",
      "options": [
        "Organizations and people.",
        "Partners and suppliers.",
        "Value streams and processes, because it covers how work flows, practices, processes, interfaces and performance measures.",
        "Information and technology."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Value streams and processes covers how work actually flows, including the practices, the processes, the interfaces between teams and the measures used to judge performance.",
      "optionReasons": [
        "Wrong: people are involved, but the focus here is on flow, interfaces and measures.",
        "Wrong: no external contributing organization is part of the scenario.",
        "Correct: work flow, interfaces and performance measures belong to value streams and processes.",
        "Wrong: measures and interfaces are not technology themselves."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "An organization entering a new market must obey a new data-protection regulation there. What kind of influence on the four dimensions is this?",
      "options": [
        "An internal factor, because the organization chooses the market.",
        "A practice, because regulation changes how teams work.",
        "A guiding principle, because it shapes decisions.",
        "An external factor, because it sits outside the organization's control."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Each dimension is influenced by internal and external factors. External factors sit outside the organization's control, such as market conditions, regulation and technology trends.",
      "optionReasons": [
        "Wrong: choosing to enter a market does not make the regulation an internal factor.",
        "Wrong: practices are internal ways of working; regulation is imposed from outside.",
        "Wrong: guiding principles are the framework's rules of thumb, not external influences.",
        "Correct: regulation is an external factor influencing the dimensions."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "Automating nearly all customer contact cuts response times, but satisfaction falls because consumers cannot reach a person. What does the framework's position on the dimensions imply?",
      "options": [
        "The change improved one dimension while damaging another, so all four must be considered together.",
        "The automation failed because information and technology cannot improve satisfaction.",
        "The organization should outsource contact to a partner.",
        "Satisfaction is a value-stream measure, so only that dimension matters here."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The four dimensions are interdependent: a change in one has consequences for the others. Automating contact can improve information and technology while damaging organizations and people when consumers lose valued human contact.",
      "optionReasons": [
        "Correct: dimensions are interdependent; gains in information and technology can damage organizations and people.",
        "Wrong: technology can improve satisfaction; the issue is ignoring the human dimension.",
        "Wrong: outsourcing is one option, not the framework's implication about interdependence.",
        "Wrong: satisfaction is not confined to one dimension."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A service manager must explain the holistic approach in one sentence. Which explanation matches the framework?",
      "options": [
        "Pick the best option within each dimension separately.",
        "Look at all four dimensions when planning, so the answer is not simply the best in one area.",
        "Let each dimension owner decide independently.",
        "Apply the dimensions only to services, not products."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The holistic approach means looking at all four dimensions when planning, so the solution is not simply the best answer in one area. The dimensions apply to digital products as well as services.",
      "optionReasons": [
        "Wrong: optimizing each dimension in isolation is the opposite of holism.",
        "Correct: the holistic approach requires considering all four dimensions together.",
        "Wrong: independent owners per dimension contradict the holistic, interdependent model.",
        "Wrong: Version 5 applies the dimensions to products and services alike."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A software house sells only downloadable products. Do the four dimensions still apply?",
      "options": [
        "No, they apply only where services are delivered.",
        "Yes, but only partners and suppliers applies to products.",
        "Yes - they apply to products and services alike, since both need all four areas considered.",
        "No, the guiding principles replace the dimensions for product-only organizations."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The scope widened to digital product and service management because organizations manage integrated products and services together. The four dimensions therefore describe the context for both, and the guiding principles stay alongside them.",
      "optionReasons": [
        "Wrong: products still need structure, technology, supplier relationships and workflows.",
        "Wrong: no single dimension covers products alone.",
        "Correct: Version 5 manages products and services together, so all four dimensions apply to both.",
        "Wrong: the principles guide decisions within the dimensions; they do not replace them."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "An auditor asks where governance, the guiding principles and the practices sit relative to the four dimensions. Which statement is correct?",
      "options": [
        "They replace the dimensions whenever a design decision is made.",
        "They sit inside the value chain and are used only during build.",
        "They are a maturity-only model used during assessments.",
        "They operate across the four dimensions, which provide the context for product and service management."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The four dimensions describe the context in which digital product and service management happens, so governance, the guiding principles, the practices and the value chain all operate across them.",
      "optionReasons": [
        "Wrong: the principles guide decisions within the dimensions; they do not replace them.",
        "Wrong: the dimensions apply across the whole lifecycle, not only during build.",
        "Wrong: the dimensions guide everyday work, not only maturity assessments.",
        "Correct: governance, principles and practices all operate across the four dimensions."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
  ],
  "ITIL5-FDN-d7s1": [
    {
      "prompt": "A colleague claims DevOps is just ITIL under another name. What does the published guidance say about DevOps?",
      "options": [
        "DevOps is a set of culture, practices and tools from the union of development and operations, distinct from ITIL.",
        "DevOps is a service management framework that replaces ITIL.",
        "DevOps is part of ITIL's value chain activities.",
        "DevOps and ITIL are the same thing with different branding."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "DevOps grew out of the union of development and operations rather than out of a service management framework. ITIL and DevOps are complementary rather than competing.",
      "optionReasons": [
        "Correct: DevOps is culture, practices and tools from development and operations, complementary to ITIL.",
        "Wrong: DevOps is not a service management framework and does not replace ITIL.",
        "Wrong: DevOps is not one of the eight lifecycle activities.",
        "Wrong: the two frameworks are complementary but distinct."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
    {
      "prompt": "A DevOps team already has flow and feedback. What does ITIL add when the two work together?",
      "options": [
        "Faster automated deployment pipelines.",
        "Practices, governance, a value focus and continual improvement.",
        "A replacement for the team's feedback loops.",
        "The detailed step-by-step workflows of each practice."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "ITIL contributes the practices, the governance, the value focus and the continual improvement that tell an organization what good looks like. DevOps shapes how the work flows and the feedback arrives.",
      "optionReasons": [
        "Wrong: automation pipelines belong to the DevOps side of the partnership.",
        "Correct: ITIL contributes practices, governance, value focus and continual improvement.",
        "Wrong: ITIL does not replace DevOps feedback loops.",
        "Wrong: ITIL does not hand the team prescriptive practice workflows."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
    {
      "prompt": "How are ITIL and DevOps complementary in the product and service development lifecycle?",
      "options": [
        "DevOps replaces ITIL practices once adopted.",
        "ITIL manages the feedback; DevOps manages the funding.",
        "DevOps shapes the way work flows and feedback arrives; ITIL provides the practices, roles and service levels within which work creates value.",
        "They are complementary only during the operate activity."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "DevOps shapes the way the work flows and the feedback arrives, and ITIL provides the framework of practices, roles and service levels within which that work creates value. The relationship spans the whole lifecycle.",
      "optionReasons": [
        "Wrong: they are complementary; DevOps does not replace ITIL practices.",
        "Wrong: this swaps the contributions of the two frameworks.",
        "Correct: DevOps shapes flow and feedback while ITIL supplies practices, roles and service levels.",
        "Wrong: the relationship spans the whole lifecycle, not only operate."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
    {
      "prompt": "A team releases small changes and uses feedback, and automates repetitive work. Which guiding principles does this reflect?",
      "options": [
        "Focus on value and collaborate and promote visibility.",
        "Keep it simple and practical and think and work holistically.",
        "Progress iteratively with feedback only.",
        "Progress iteratively with feedback, and optimize and automate."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The framework's guiding principles already reflect what DevOps has popularized, particularly progress iteratively with feedback and optimize and automate.",
      "optionReasons": [
        "Wrong: these are genuine principles, but not the ones the guidance ties to DevOps.",
        "Wrong: these are genuine principles, but not the ones tied to DevOps in the guidance.",
        "Wrong: this captures only one of the two; optimize and automate is the other.",
        "Correct: the guidance names progress iteratively with feedback and optimize and automate."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
    {
      "prompt": "A candidate expects Foundation questions on the exact step-by-step workflow of each ITIL practice. What does the guidance say?",
      "options": [
        "Foundation tests how the pieces fit together, not detailed practice workflows; detail sits in advanced modules.",
        "Foundation requires candidates to memorise every practice workflow.",
        "Only the value chain workflows are tested at Foundation.",
        "Detailed workflows are tested only when AI is involved."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The qualification deliberately does not test the detailed step-by-step workflows of individual practices at Foundation level; detailed implementation knowledge sits in the advanced modules.",
      "optionReasons": [
        "Correct: Foundation covers how the pieces fit together, leaving detailed workflows to advanced modules.",
        "Wrong: Foundation explicitly avoids detailed step-by-step workflow testing.",
        "Wrong: the value chain is part of the fit-together picture, not the sole Foundation content.",
        "Wrong: AI does not change what Foundation expects of practice workflows."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
    {
      "prompt": "What does PRINCE2 give an organization running change projects?",
      "options": [
        "A way to run services without projects.",
        "A set of ITIL practices for incident and change management.",
        "A structured project method with defined roles, stages and controls to deliver to scope, time, cost and quality.",
        "A billing model for cloud consumption."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "PRINCE2 is a structured method for managing projects. It gives an organization a consistent way of running a project, with defined roles, stages and controls, so that change is delivered to a defined scope, time, cost and quality.",
      "optionReasons": [
        "Wrong: PRINCE2 runs projects, not services without them.",
        "Wrong: ITIL practices are separate from PRINCE2's project method.",
        "Correct: PRINCE2 structures projects with roles, stages and controls against scope, time, cost and quality.",
        "Wrong: PRINCE2 is not a billing model."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
    {
      "prompt": "Why does project management matter to an ITIL service organization?",
      "options": [
        "Because ITIL forbids any work outside projects.",
        "Because projects replace service management practices.",
        "Because only PRINCE2-certified staff may improve services.",
        "Because improvement work is delivered as projects, and without discipline the work slips, benefits are missed and practices are never put in place."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Much of the improvement work in a service organization is delivered as projects. Without a disciplined way of running them, the work slips, the benefits are not realized and the practices are never actually put in place.",
      "optionReasons": [
        "Wrong: ITIL does not require all work to be project work.",
        "Wrong: projects deliver change; practices continue running the service - one does not replace the other.",
        "Wrong: certification is not the point; disciplined delivery is.",
        "Correct: project discipline makes improvement work land so benefits are realized and practices are embedded."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
    {
      "prompt": "A PRINCE2 project implements an ITIL practice and then closes. What happens next?",
      "options": [
        "The practice stops when the project closes.",
        "The ITIL practices continue to run, support and improve the service after the project has closed.",
        "ITIL and PRINCE2 merge into a single method.",
        "The service is handed to DevOps and ITIL no longer applies."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "PRINCE2 manages the project that delivers the change, and the ITIL practices then run, support and improve the service that the project has delivered. The practices continue after the project has closed.",
      "optionReasons": [
        "Wrong: the practices are the ongoing work and survive the project's closure.",
        "Correct: PRINCE2 delivers the change; ITIL practices run, support and improve the service thereafter.",
        "Wrong: they remain complementary, distinct frameworks.",
        "Wrong: DevOps is complementary too, not a replacement for ITIL."
      ],
      "source": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf"
    },
  ],
  "ITIL5-FDN-d4s1": [
    {
      "prompt": "Which of these is one of the five components of the ITIL Value System?",
      "options": [
        "Organizations and people.",
        "Continual improvement.",
        "Discover.",
        "Focus on value."
      ],
      "correct": 1,
      "difficulty": 1,
      "explanation": "The five components are the guiding principles, governance, the value chain, management practices and continual improvement. Organizations and people is a dimension; discover is a lifecycle activity; focus on value is a guiding principle.",
      "optionReasons": [
        "Wrong: organizations and people is one of the four dimensions, not a value-system component.",
        "Correct: continual improvement is one of the five components.",
        "Wrong: discover is one of the eight Product and Service Lifecycle activities.",
        "Wrong: focus on value is one of the guiding principles."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A team is choosing between two design options. What do the guiding principles do in the value system?",
      "options": [
        "They make the choice for the team automatically.",
        "They replace governance for design decisions.",
        "They are only applied during continual improvement.",
        "They are rules of thumb that shape how decisions are made and how the other components are applied."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The guiding principles are the rules of thumb that shape the way decisions are made and the way the other components are applied. They guide decisions; they do not make them or replace governance.",
      "optionReasons": [
        "Wrong: principles guide people; they do not make choices automatically.",
        "Wrong: governance directs and controls; principles do not replace it.",
        "Wrong: principles inform decisions everywhere, not only in continual improvement.",
        "Correct: guiding principles are rules of thumb shaping decisions and component application."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A board sets direction and priorities, monitors performance against objectives, and controls work so it stays aligned with strategy. Which component's activities are these?",
      "options": [
        "Governance.",
        "The value chain.",
        "Management practices.",
        "Continual improvement."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Governance directs and controls the organization. Its activities include setting direction and priorities, monitoring performance against objectives, and controlling the work so that it stays aligned with the organization's purpose and strategy.",
      "optionReasons": [
        "Correct: setting direction, monitoring performance and controlling alignment are governance activities.",
        "Wrong: the value chain models how work flows, not governance oversight.",
        "Wrong: practices carry out the work; they do not set organizational direction.",
        "Wrong: continual improvement keeps the system getting better; it is not the direction-setting component."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A new governance board rejects every change request 'to be safe'. A colleague says governance should be enabling. What does enabling mean here?",
      "options": [
        "Approving every request without review.",
        "Setting direction, monitoring performance and controlling work so the organization can create value.",
        "Blocking anything that carries risk.",
        "Delegating all decisions to the service desk."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Governance is enabling rather than controlling: it is what allows the organization to create value rather than what stops it doing things. It sets direction, monitors performance and controls alignment with purpose and strategy.",
      "optionReasons": [
        "Wrong: automatic approval removes control altogether; that is neither enabling nor governance.",
        "Correct: enabling governance sets direction, monitors performance and controls alignment so value can be created.",
        "Wrong: blocking everything is purely controlling, not enabling.",
        "Wrong: delegation to the service desk is an operating decision, not the meaning of enabling governance."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "How do the value chain and management practices differ in the value system?",
      "options": [
        "They are the same thing under different names.",
        "The value chain models the activities through which work flows; management practices supply the practices, roles, tools and ways of working that carry out the work.",
        "The value chain is used only at Foundation level; practices only at advanced level.",
        "Management practices govern the organization; the value chain delivers value alone."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "The value chain is the model of the activities through which the work is done (in Version 5 expressed through the eight Product and Service Lifecycle activities). The management practices are the resources that carry out that work: the practices, the roles, the tools and the ways of working.",
      "optionReasons": [
        "Wrong: they are distinct components with distinct roles in the value system.",
        "Correct: the chain models the flow of work; practices supply the means to do the work.",
        "Wrong: both components appear at Foundation level.",
        "Wrong: governance directs and controls; practices carry out work."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "A team treats improvement as a yearly project instead of part of daily work. What does Version 5 say about continual improvement?",
      "options": [
        "It was removed from the value system in Version 5.",
        "It applies only to the operate activity.",
        "It is a separate initiative outside the value system.",
        "It is a component in its own right, embedded in every activity."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "In Version 5, continual improvement is treated as a component in its own right, embedded in every activity rather than run as an annual project.",
      "optionReasons": [
        "Wrong: continual improvement remains a core component of the value system.",
        "Wrong: it is embedded across activities, not confined to operate.",
        "Wrong: it sits inside the value system, not outside it.",
        "Correct: continual improvement is its own component and is embedded in every activity."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "What does the ITIL Value System do with opportunity and demand?",
      "options": [
        "It turns opportunity and demand into value through its components working together.",
        "It records demand but passes opportunity to governance alone.",
        "It converts demand directly into the eight lifecycle activities.",
        "It replaces opportunity and demand with the four dimensions."
      ],
      "correct": 0,
      "difficulty": 1,
      "explanation": "The vendor describes the ITIL Value System as the set of components that work together to turn opportunity and demand into value.",
      "optionReasons": [
        "Correct: the components work together to turn opportunity and demand into value.",
        "Wrong: governance alone does not convert demand; the whole system works together.",
        "Wrong: the activities carry out work; they are not the conversion itself.",
        "Wrong: the dimensions provide context; they do not replace opportunity and demand."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
    {
      "prompt": "An auditor asks what holds the value system together while the four dimensions provide the context. Which pairing is right?",
      "options": [
        "The guiding principles and the value chain.",
        "Management practices and the value chain.",
        "Governance and continual improvement.",
        "The four dimensions and the guiding principles."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "The four dimensions describe the context, the guiding principles guide the decisions, the practices and the value chain describe the work, and governance and continual improvement hold it together.",
      "optionReasons": [
        "Wrong: principles guide decisions and the chain models work; neither holds the system together.",
        "Wrong: practices carry out work; they do not hold the system together with the chain.",
        "Correct: governance and continual improvement hold the value system together.",
        "Wrong: dimensions provide context and principles guide decisions."
      ],
      "source": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154"
    },
  ],
  "ITIL5-FDN-d6s1": [
    {
      "prompt": "A system assesses loan applications by learning from historical data and underwrites them without human involvement. Which term fits?",
      "options": [
        "Artificial intelligence - software performing tasks that normally need human intelligence, such as reasoning, learning and understanding language.",
        "Generative AI, because it produces a new underwriting document.",
        "Agentic AI, because it uses a tool to access the database.",
        "AI maturity, because one model is in use."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Artificial intelligence is the capability of software systems to perform tasks that normally need human intelligence, such as reasoning, learning and understanding language. Generative AI creates new content; agentic AI plans action sequences.",
      "optionReasons": [
        "Correct: reasoning-based decisions from learned data fit the definition of artificial intelligence.",
        "Wrong: generative AI creates new content such as text or code; it is not reasoning itself.",
        "Wrong: agentic AI plans and carries out sequences of actions toward a goal; a single underwriting decision is not necessarily that.",
        "Wrong: AI maturity measures organizational adoption, not what a system does."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "A support tool drafts knowledge-base articles from resolved ticket notes. Which AI branch is this?",
      "options": [
        "Agentic AI, because it acts on tickets.",
        "Generative AI - the branch that produces new content such as text, code, images or audio from instructions and prompts.",
        "AI maturity, because articles measure adoption.",
        "Artificial intelligence generally, but none of the specific branches."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Generative AI, or GenAI, is the branch of AI that produces new content such as text, code, images or audio from instructions and prompts given to it. Drafting articles from prompts is generative AI.",
      "optionReasons": [
        "Wrong: agentic AI plans and carries out sequences of actions toward a goal, which drafting an article is not.",
        "Correct: generating new text from source material is generative AI.",
        "Wrong: AI maturity describes how far an organization has adopted AI, not a content-creation tool.",
        "Wrong: this is a specific branch - generative AI - not just AI in general."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "An AI system plans a sequence of actions - check readiness, schedule deployment, roll back if metrics worsen - working within defined permissions and human oversight. Which term fits?",
      "options": [
        "Generative AI, because it writes deployment scripts.",
        "AI maturity, because deployment frequency measures maturity.",
        "Agentic AI - it plans and carries out a sequence of actions toward a goal, using tools within defined permissions, with human oversight.",
        "Artificial intelligence, but not any specific branch."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Agentic AI is the branch of AI that can plan and carry out a sequence of actions toward a goal, using tools and working within defined permissions, with human oversight. The distinction matters for governance: agents need permissions, monitoring and an audit trail.",
      "optionReasons": [
        "Wrong: generative AI creates content rather than executing action sequences.",
        "Wrong: AI maturity is an organizational measure, not a system that acts.",
        "Correct: planning and executing actions within permissions under oversight is agentic AI.",
        "Wrong: the description matches the specific branch, agentic AI."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "A marketing team uses AI to draft campaign copy. What does the framework's governance distinction require before the copy is used?",
      "options": [
        "The copy can be published immediately because AI produced it.",
        "The copy must be treated as agentic AI and given an audit trail.",
        "The copy must be registered as a product before publication.",
        "Generated content is reviewed before it is used, unlike an agent which needs permissions, monitoring and an audit trail."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The distinction between generative and agentic AI matters for governance: generated content is reviewed before it is used, while an agent acting on its own needs clear permissions, monitoring and an audit trail.",
      "optionReasons": [
        "Wrong: generated content must be reviewed before use; immediate publication skips that control.",
        "Wrong: drafting copy is generative AI, not agentic AI, so the agent controls do not apply.",
        "Wrong: registration as a product is not the governance distinction described.",
        "Correct: generated content is reviewed before use; autonomous agents need permissions, monitoring and an audit trail."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "An AI agent will open change tickets and apply patches on its own. What does it need beyond a good model?",
      "options": [
        "Clear permissions, monitoring and an audit trail.",
        "A bigger training dataset.",
        "Approval from the vendor that built it.",
        "A generative-AI component to explain itself."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Agentic AI acting on its own needs clear permissions, monitoring and an audit trail. Responsibility for an AI-assisted decision does not move to the tool; the organization remains accountable.",
      "optionReasons": [
        "Correct: autonomous action requires defined permissions, monitoring and an audit trail.",
        "Wrong: more training data does not replace governance controls for an acting agent.",
        "Wrong: vendor approval does not transfer accountability or supply monitoring.",
        "Wrong: explanation components do not substitute for permissions, monitoring and audit."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "A team uses AI to check release readiness and automate deployment steps before a new version goes live. Which lifecycle activity does this assist?",
      "options": [
        "Discover, because it analyses feedback.",
        "Transition, because it checks readiness and automates deployment steps.",
        "Operate, because it predicts failures.",
        "Support, because it triages requests."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "In transition, AI can check readiness and automate deployment steps. Other lifecycle assists include operate (predicting failures, detecting anomalies) and support (triaging and resolving routine requests).",
      "optionReasons": [
        "Wrong: discovering analyses feedback and market data to surface opportunities.",
        "Correct: checking readiness and automating deployment steps are transition assists named in the guidance.",
        "Wrong: predicting failures belongs to operate.",
        "Wrong: triaging requests belongs to support."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "A service owner asks how AI supports the value chain activities rather than one lifecycle activity. Which statement is correct?",
      "options": [
        "AI replaces the value chain entirely.",
        "AI is used only in the discover activity of the value chain.",
        "AI automates the repetitive parts of activities and brings the data the activities need into decisions.",
        "The value chain does not apply to AI-enabled work."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "AI supports the value chain activities by automating the repetitive parts of the activities and by bringing the data that the activities need into the decision.",
      "optionReasons": [
        "Wrong: AI supports the chain; it does not replace it.",
        "Wrong: AI assists across lifecycle activities, not only discover.",
        "Correct: automation of repetition and data for decisions is how AI supports value chain activities.",
        "Wrong: AI-enabled products and services are governed within the framework; the chain still applies."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
    {
      "prompt": "A vendor tells an organization the framework requires its specific AI product. What does the guidance actually say about technology choice?",
      "options": [
        "The framework mandates one approved AI product per organization.",
        "Organizations must use generative AI only.",
        "The framework is tied to the vendor's own AI platform.",
        "The framework is technology-agnostic: adopt appropriate AI today and different ones later; the point is the way of working."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The framework remains technology-agnostic, so an organization can adopt appropriate AI technologies today and different ones later. The point is the way of working: integrate AI where it genuinely improves the work, and keep accountability for the result.",
      "optionReasons": [
        "Wrong: the framework does not mandate any specific product.",
        "Wrong: no single AI branch is mandated.",
        "Wrong: the framework is not tied to any vendor's platform.",
        "Correct: technology-agnosticism means appropriate AI now, possibly different AI later, with the way of working as the point."
      ],
      "source": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5"
    },
  ],
};

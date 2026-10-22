# SAP-ABAPD — SAP Certified - Back-End Developer - ABAP Cloud (C_ABAPD)

You are writing **original practice questions** for CertForge, an exam-preparation
site. Your work goes into a live question bank that learners are marked against, so the
standard is higher than "plausible": every question must be answerable, every distractor
must be wrong for a reason that is worth learning, and every fact must be true.

## The rules that are not negotiable

1. **Original questions only.** Write new questions to the published syllabus. Never
   reproduce, quote or reconstruct a question from a real exam, a past paper, a dump, a
   brain dump, or a memory of someone else's questions. If a question feels like you have
   seen it before, write a different one.
2. **No claim the body does not publish.** Do not invent a pass mark, an exam duration, a
   weight, or a domain. If the blueprint does not state it, it does not go in the question.
3. **Every wrong option gets a reason that says why it is wrong *for this question*.**
   "Incorrect" is not a reason. "Wrong: the appliance requires a routed subnet, and this
   design has no layer-3 interface" is a reason.
4. **The right option's reason says why it is right**, and it may add the reasoning the
   learner needs.
5. **The explanation** says why the answer is right and gives the reasoning, in two or
   three sentences. It does not repeat the question.
6. **The answer key is spread across the four options.** No option may hold more than
   about 40% of the key. If you wrote four questions in a row with the answer in the same
   place, move them.
7. **The arithmetic is checked.** For any question with numbers, work out every option by
   hand, longhand, and confirm that exactly one is right. The reason for a numeric option
   shows the working that produces it. If you cannot do a calculation reliably, write a
   different question.
8. **At least three of the questions in each lesson are multiple-response** (more than one
   correct option). Mark them with an array for "c": [0, 2]. Every option in a
   multiple-response item needs a reason, and every option that is not correct needs a
   "Wrong:" reason.
9. **The difficulty is honest.** 1 is recall, 2 is a single step, 3 is a decision, 4 needs
   two domains at once, 5 needs the scenario worked through.
10. **No filler.** A question that any reader of the subject could answer without thinking
    is not worth a learner's time. If you cannot make it harder, make it different.

## How much to write

**Write 40 questions.** That is the most that fits in one answer without being cut
off. Write more if you can keep them good — but never at the cost of the checks below.
Spread them across the lessons: every lesson in the list below should get at least one, and
the lessons with more syllabus in them should get more.

## The shape of the answer

Return **only** a JSON object, no prose before it, in exactly this shape:

```json
{
  "exam": "EXAM-ID",
  "slug": "the-course-slug",
  "questions": [
    {
      "k": "the lesson's source key, copied from the lesson list below",
      "p": "the question, as one string",
      "o": ["first option", "second option", "third option", "fourth option"],
      "c": 0,
      "d": 3,
      "e": "why the answer is right, and the reasoning behind it",
      "r": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
      "s": "the URL of the page you took the facts from"
    }
  ]
}
```

- "c" is the index of the correct option, counting from zero. Use an array like [0, 2]
  for a multiple-response question.
- "r" has one entry per option, in the same order as "o". The right option's entry
  starts with "Correct:" and the others start with "Wrong:".
- "s" is the page the facts came from, on the examining body's own site.

**Before you answer, check your own work:** every numeric option worked out longhand,
exactly one right answer in every single-response item, the key spread across the four
options, every lesson covered, and no question that repeats one of the questions already
in the bank (they are listed below, cut short — do not write the same question again).

Then, after the JSON, add two short lines: how many questions you wrote, and how many
you hand-checked the arithmetic on.

---

# This examination

- **Exam code:** SAP-ABAPD
- **Course slug:** sap-ababd-sap-certified-associate-abap-developer
- **Examining body:** SAP
- **The bank has 200 questions. The floor is 300, so it needs 100 more — this round should bring 40.**

## The published blueprint

Using ABAP and Building Data Models (61%)
Designing Effective Object-Oriented Code (21-30%)
Applying Basic Techniques and Concepts (11-20%)

## Where the facts come from

- examGuide: https://learning.sap.com/certifications/sap-certified-associate-back-end-developer-abap-cloud
- examTopics: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SAP-ABAPD-d1s1 — 1.1 ABAP Language Core: Types, Internal Tables and Strings   (domain: Domain 1: Using ABAP and Building Data Models; 16 questions already)
- SAP-ABAPD-d1s2 — 1.2 Internal Table Access, Table Expressions and Iteration   (domain: Domain 1: Using ABAP and Building Data Models; 15 questions already)
- SAP-ABAPD-d1s3 — 1.3 ABAP SQL: Reads, Writes, Null Values and Buffering   (domain: Domain 1: Using ABAP and Building Data Models; 16 questions already)
- SAP-ABAPD-d1s4 — 1.4 Core Data Services: Entity Types, Associations and Compositions   (domain: Domain 1: Using ABAP and Building Data Models; 13 questions already)
- SAP-ABAPD-d1s5 — 1.5 RAP Business Objects: Structure, Behaviour and Implementation Types   (domain: Domain 1: Using ABAP and Building Data Models; 15 questions already)
- SAP-ABAPD-d1s6 — 1.6 RAP Operations, Actions, Validations and Determinations   (domain: Domain 1: Using ABAP and Building Data Models; 15 questions already)
- SAP-ABAPD-d1s7 — 1.7 Projections, Service Definitions, Service Bindings and OData   (domain: Domain 1: Using ABAP and Building Data Models; 15 questions already)
- SAP-ABAPD-d1s8 — 1.8 Consuming Business Objects, EML, Authorisation, Drafts and Events   (domain: Domain 1: Using ABAP and Building Data Models; 15 questions already)
- SAP-ABAPD-d2s1 — 2.1 Classes, Visibility Sections and Encapsulation   (domain: Domain 2: Designing Effective Object-Oriented Code; 11 questions already)
- SAP-ABAPD-d2s2 — 2.2 Inheritance, Redefinition and Abstract or Final   (domain: Domain 2: Designing Effective Object-Oriented Code; 12 questions already)
- SAP-ABAPD-d2s3 — 2.3 Interfaces, Polymorphism and Design Principles   (domain: Domain 2: Designing Effective Object-Oriented Code; 11 questions already)
- SAP-ABAPD-d2s4 — 2.4 Exception Handling and ABAP Unit Test Design   (domain: Domain 2: Designing Effective Object-Oriented Code; 11 questions already)
- SAP-ABAPD-d3s1 — 3.1 ABAP Development Tools for Eclipse: Projects, Editors and Templates   (domain: Domain 3: Applying Basic Techniques and Concepts; 11 questions already)
- SAP-ABAPD-d3s2 — 3.2 Clean Core, Released APIs and ABAP Language Versions   (domain: Domain 3: Applying Basic Techniques and Concepts; 12 questions already)
- SAP-ABAPD-d3s3 — 3.3 Debugging, Quality Checks and Transport Management   (domain: Domain 3: Applying Basic Techniques and Concepts; 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SAP-ABAPD-d1s1: A retail company runs its booking report on ABAP Cloud and needs one customer row by customer ID on almost eve
- SAP-ABAPD-d1s1: A development team declares a hashed carrier table and lets the standard key apply because nobody named the ke
- SAP-ABAPD-d1s1: A performance review of a sorted table loop shows the system field sy-tabix carrying the current line number i
- SAP-ABAPD-d1s1: A colleague writes a loop over a hashed table and reads sy-subrc behind the ENDLOOP to learn whether at least 
- SAP-ABAPD-d1s1: Your team replaces a READ TABLE statement with a table expression so that the value can be used directly insid
- SAP-ABAPD-d1s1: A logistics team wants a hashed carrier table with fast lookup by carrier ID plus a second sorted key for city
- SAP-ABAPD-d1s1: A reviewer asks why your program always names the key explicitly in READ TABLE and LOOP AT statements although
- SAP-ABAPD-d1s1: You are writing a formatter for a business object key and need a character string whose length adapts to the d
- SAP-ABAPD-d1s1: Your team asks whether a structure that contains a string can still be used as a character-like field like a f
- SAP-ABAPD-d1s1: A developer builds a message that mixes static text with a runtime value and asks whether the pipe character c
- SAP-ABAPD-d1s1: Your reviewer asks why a formal parameter typed with the generic type ANY TABLE cannot simply receive any inte
- SAP-ABAPD-d1s1: You are sizing an internal table that will hold roughly 50,000 rows and want to avoid repeated reallocation of
- SAP-ABAPD-d1s1: A reviewer asks why the RAP runtime refuses an explicit COMMIT WORK inside the behaviour pool of a business ob
- SAP-ABAPD-d1s1: You are asked to document a helper that takes a generic structure and returns it unchanged so that the reader 
- SAP-ABAPD-d1s1: Your team measures a batch job that fills a standard table with APPEND and then reads rows by key, and the res
- SAP-ABAPD-d1s1: A business object exposes a travel entity and its booking child, and the runtime must treat the booking as par
- SAP-ABAPD-d1s2: A service needs the single booking row that belongs to travel number 4711 in a hashed table, and the caller mu
- SAP-ABAPD-d1s2: A performance review points out that a routine issues one READ TABLE per line of a 40,000 row result set. Whic
- SAP-ABAPD-d1s2: Your program reads a table expression inside a statement and the auditor asks which system field the expressio
- SAP-ABAPD-d1s2: A developer wants to overwrite a field of a booking row that was located in a sorted table through a table exp
- SAP-ABAPD-d1s2: Your team fills a table with APPEND and then reads rows with READ TABLE using a key. Which statement from the 
- SAP-ABAPD-d1s2: A program iterates over a hashed table and the reviewer notes that sy-tabix stays at 0 in every pass, which lo
- SAP-ABAPD-d1s2: Your team uses a generic table type in a method signature and passes a hashed table with a unique primary key 
- SAP-ABAPD-d1s2: A business calculation sums the values of a nested internal table, and the team wants to avoid a manual loop o
- SAP-ABAPD-d1s2: Your report needs the customers of a travel grouped by the agency that booked them, and the report is built on
- SAP-ABAPD-d1s2: A developer is about to change a table body while a loop over that same table is still running, which puts the
- SAP-ABAPD-d1s2: You need to read one line of a table whose key you do not know exactly, and you want the runtime to search the
- SAP-ABAPD-d1s2: Your team maintains a table of bookings and needs to add a whole set of lines from a second table in one state
- SAP-ABAPD-d1s2: An operation reads the same internal table line several times in one arithmetic expression. Which documented p
- SAP-ABAPD-d1s2: A loop over a table collects lines into a second table. The runtime shows sy-subrc set to 4 behind the ENDLOOP
- SAP-ABAPD-d1s2: Your program needs to read a nested table's last path node inside a loop, and the nested table is reached thro
- SAP-ABAPD-d1s3: A reviewer asks why your team models a reusable reporting view in CDS rather than writing the same ad-hoc SELE
- SAP-ABAPD-d1s3: Your program selects a column that is empty in the database and the tester asks why the ABAP field ends up wit
- SAP-ABAPD-d1s3: A team bulk-loads 20,000 rows into a writable CDS view entity and then asks why the job was slow compared with
- SAP-ABAPD-d1s3: A quality review finds that a report reads the same customising table on every request and the buffer is not a
- SAP-ABAPD-d1s3: Your program reads a buffered table but the Data Preview still shows a fresh result while the program sees old
- SAP-ABAPD-d1s3: A developer needs the total number of rows of a sales table and writes a SELECT with COUNT over a single colum
- SAP-ABAPD-d1s3: Your team plans to read from a CDS view entity that is also read through AMDP methods elsewhere in the same pr
- SAP-ABAPD-d1s3: A report joins several large tables and the reviewer asks for the documented rules that keep the load on the d
- SAP-ABAPD-d1s3: Your ABAP Cloud program raises a database error and the tester wants the exact runtime error code for a genera
- SAP-ABAPD-d1s3: A developer inserts rows into a global temporary table and then commits the work, and the job aborts on the co
- SAP-ABAPD-d1s3: An ABAP Cloud developer asks why the syntax check in their project is stricter than in a classic ABAP system, 
- SAP-ABAPD-d1s3: A tester runs an ABAP SQL read in a program that uses the ABAP for Cloud Development language version and noti
- SAP-ABAPD-d1s3: A developer reports that a read against a table with a key specification fails although the row plainly exists
- SAP-ABAPD-d1s3: A performance analyst tells the team that their program reads the same data repeatedly inside a loop over a ta
- SAP-ABAPD-d1s3: Your team must model a hierarchy over a parent-child table structure and expose it in a tree view within a RAP
- SAP-ABAPD-d1s3: A report reads a persisted database table and the tester asks whether the ABAP SQL interface applies implicit 
- SAP-ABAPD-d1s4: Your data model needs a structure that carries ABAP logic rather than a database artefact, for example a param
- SAP-ABAPD-d1s4: A developer asks whether the custom entity they use for a RAP unmanaged query can be read directly with a SELE
- SAP-ABAPD-d1s4: Your review asks why the travel view entity uses an association to the agency entity rather than repeating the
- SAP-ABAPD-d1s4: You model a travel and its booking and the activation of the composition on the parent fails with a syntax err
- SAP-ABAPD-d1s4: A data model links a travel to exactly one agency and an agency to many travels, and the association is writte
- SAP-ABAPD-d1s4: Your colleague asks why a composition child cannot exist without its parent, and the answer has to hold for th
- SAP-ABAPD-d1s4: A reviewer asks how a CDS view entity exposes a primary key and why the elements of the select list matter for
- SAP-ABAPD-d1s4: You want to group the properties of a view entity so that consumers see a stable contract, and the model is st
- SAP-ABAPD-d1s4: A developer wants to know which technical object type to filter for when searching for CDS data definitions in
- SAP-ABAPD-d1s4: Your team wants a data model that returns live analytical data to a consumer, and the model must not create a 
- SAP-ABAPD-d1s4: A developer asks how a CDS entity that is built on top of another CDS entity inherits the semantic properties 
- SAP-ABAPD-d1s4: Your architect asks which analysis tools ADT provides for a view entity that has grown complex and is hard to 
- SAP-ABAPD-d1s4: Your team asks why a business object that uses an unmanaged query needs a custom entity rather than a view ent
- SAP-ABAPD-d1s5: You are designing a RAP business object for a travel with its bookings in ABAP Cloud, and the reviewer asks wh
- SAP-ABAPD-d1s5: Your team writes a behaviour definition that refers to two root entities of the same composition tree. Which r
- SAP-ABAPD-d1s5: A business object in your project needs to be consumed by another software component with lifecycle stability,
- SAP-ABAPD-d1s5: Your team must decide between a managed and an unmanaged business object for a new application. Which statemen
- SAP-ABAPD-d1s5: A developer working in a managed business object asks how much of the standard behaviour still has to be writt
- SAP-ABAPD-d1s5: Your team has legacy business logic in function modules and wants to reuse it inside a RAP business object wit
- SAP-ABAPD-d1s5: Your team has a managed business object and now has to persist the data in a different database table than the
- SAP-ABAPD-d1s5: You open a behaviour pool in ADT and notice that the global class is implicitly abstract and final. Which cons
- SAP-ABAPD-d1s5: A developer asks which class a local handler class in a behaviour pool has to inherit from so that the runtime
- SAP-ABAPD-d1s5: A reviewer asks what the difference between a parent entity, a child entity and a leaf entity is in the struct
- SAP-ABAPD-d1s5: Your team drafts the behaviour definition of a travel and lists the behaviour characteristics it wants to set.
- SAP-ABAPD-d1s5: A business object exposes a travel with its bookings and the reviewer asks which operations count as read oper
- SAP-ABAPD-d1s5: You are implementing a business object and the reviewer asks why the local handler and saver classes are re-in
- SAP-ABAPD-d1s5: A team wants the RAP runtime to expose one business object to two different consumers with different field set
- SAP-ABAPD-d1s5: Your team has to release a business object so that another software component can extend it with lifecycle sta
- SAP-ABAPD-d1s6: Your team needs a travel booking action that sets the status of a travel instance to booked from a Fiori eleme
- SAP-ABAPD-d1s6: A reviewer asks which situations can trigger an action in a RAP business object, because the team plans to cal
- SAP-ABAPD-d1s6: Your team exposes an action through an OData V2 service and the tester reports that a complex importing parame
- SAP-ABAPD-d1s6: You implement a determination that recalculates a total price when the quantity of an item changes, and the re
- SAP-ABAPD-d1s6: A validation in your unmanaged business object must check a customer id on every update of an active instance.
- SAP-ABAPD-d1s6: A validation in your business object finds a customer id that is not valid, and the tester asks how the instan
- SAP-ABAPD-d1s6: A draft instance is created and then updated, and a determine action calls a determination on save. Which oper
- SAP-ABAPD-d1s6: Your team has to decide at which point the runtime lets a determination compute the final values before the da
- SAP-ABAPD-d1s6: Your team is tracing a business object request in the debugger and wants to know where the runtime guarantees 
- SAP-ABAPD-d1s6: A business object reports that an instance could not be saved because a validation failed during the save sequ
- SAP-ABAPD-d1s6: Your consumer needs to know which instances of a create operation failed and why, so that it can show the righ
- SAP-ABAPD-d1s6: A developer asks what the %CID component of the derived RAP data types is used for, since the behaviour pool c
- SAP-ABAPD-d1s6: A validation on your travel entity checks the customer id, and the reviewer asks which fields may be used as i
- SAP-ABAPD-d1s6: Your team adds a new action to a managed travel business object and asks what has to change beyond the behavio
- SAP-ABAPD-d1s6: A tester reports that a determination triggered on modify fails when the consumer creates and deletes the same
- SAP-ABAPD-d1s7: Your team wants one travel business object to serve two different UIs with different field sets. Which documen
- SAP-ABAPD-d1s7: A developer adds a new persistent field to a projection view of the travel model and the activation of the vie
- SAP-ABAPD-d1s7: Your projection view aliases the currency element, and the amount annotation of the base view no longer resolv
- SAP-ABAPD-d1s7: A developer writes a projection behaviour definition and wants to expose one action of the base object to the 
- SAP-ABAPD-d1s7: Your team writes a projection behaviour definition that sets a field to read only although the base behaviour 
- SAP-ABAPD-d1s7: Your team writes a service definition for the travel service and wants the travel entity to appear first in th
- SAP-ABAPD-d1s7: A developer asks which transport type the service definition object uses, and how the service is then exposed 
- SAP-ABAPD-d1s7: Your team has to expose a reporting data model to a consumer that reads it with open SQL, and the reviewer ask
- SAP-ABAPD-d1s7: A developer asks for the URL under which the OData service of a service binding named ZUI_TRAVEL is reachable 
- SAP-ABAPD-d1s7: Your team has to move a published OData service from the development system into a quality system, and the loc
- SAP-ABAPD-d1s7: A consumer needs a value help in a Fiori elements app and the tester asks which of the four exposure types act
- SAP-ABAPD-d1s7: Your team needs a Fiori elements app on top of a transactional service and the reviewer asks which protocol to
- SAP-ABAPD-d1s7: A developer asks how the runtime reports a problem with a service definition when the service binding is opene
- SAP-ABAPD-d1s7: Your team wants to expose a travel business object as a stable Web API for an external consumer that is not pa
- SAP-ABAPD-d1s7: Your service definition exposes an abstract entity and the service binding cannot be published, so the Fiori a
- SAP-ABAPD-d1s8: Your team wants to call a released travel business object from ABAP code without going through OData or a user
- SAP-ABAPD-d1s8: Your team consumes a business object that it did not build, and the reviewer asks which EML statement is not a
- SAP-ABAPD-d1s8: Your EML test outside a behaviour pool reports that the unit of work is not terminated after the modify statem
- SAP-ABAPD-d1s8: Your EML modify statement creates and creates by association in the same call using a content id reference, an
- SAP-ABAPD-d1s8: Your business object has to let only HR representatives create employee instances, and the reviewer asks which
- SAP-ABAPD-d1s8: A business object defines an authorisation master entity and a child entity that should inherit the check for 
- SAP-ABAPD-d1s8: Your team wants a privileged consumer that may bypass the authorisation checks of the business object without 
- SAP-ABAPD-d1s8: A Fiori elements app must hide the button of an action for instances whose status is already booked, and the s
- SAP-ABAPD-d1s8: Your business object assigns the primary key of a travel instance only after the save sequence has passed the 
- SAP-ABAPD-d1s8: Your business object must prevent two users from modifying the same travel instance at the same time, and the 
- SAP-ABAPD-d1s8: Your team wants several users to work at the same time on one travel instance without blocking each other, and
- SAP-ABAPD-d1s8: Your team needs a consumer to be notified when a travel instance is created, and the reviewer asks where in th
- SAP-ABAPD-d1s8: A consumer must reload the total price of a travel when the user changes the booking fee in the UI of a draft-
- SAP-ABAPD-d1s8: Your business object has to reject an update for a user who is not authorised for the incoming values of the r
- SAP-ABAPD-d1s8: Your team implements a query for a read-only reporting scenario and asks how the query runtime is provided in 
- SAP-ABAPD-d2s1: A reviewer asks what the class guarantees about the data of its objects, and the class is developed in ABAP Cl
- SAP-ABAPD-d2s1: Your team asks where a class constant and a class attribute live at runtime, and how they differ from an insta
- SAP-ABAPD-d2s1: Your team wants to expose a class to other programs, and the class is published in the global class library of
- SAP-ABAPD-d2s1: Your colleague says a method of a class can read the private attribute of another object of the same class, an
- SAP-ABAPD-d2s1: Your reviewer asks whether the sections PUBLIC SECTION, PROTECTED SECTION and PRIVATE SECTION all have to appe
- SAP-ABAPD-d2s1: A developer asks where a class component that is not a method, an attribute or an event belongs, and the class
- SAP-ABAPD-d2s1: Your team is asked why the ABAP documentation distinguishes between types and objects when a class is designed
- SAP-ABAPD-d2s1: A code review finds that a class exposes a helper method to its own subclasses only, and the reviewer asks whi
- SAP-ABAPD-d2s1: Your architect wants a class whose instances may never be created, because it only serves as a common base for
- SAP-ABAPD-d2s1: A review question asks why a method of a class can call an abstract method of the same class even though the a
- SAP-ABAPD-d2s1: Your team builds a helper class that is used by one program only, and the reviewer asks whether it still has t
- SAP-ABAPD-d2s2: Your team subclasses a class that has a private attribute, and the reviewer asks whether the subclass can read
- SAP-ABAPD-d2s2: Your architect asks how many direct superclasses a class may have in ABAP Objects, and the hierarchy is part o
- SAP-ABAPD-d2s2: A developer wants to specialise a public method of a superclass in the subclass, and the reviewer asks what ma
- SAP-ABAPD-d2s2: A subclass redefines a method and wants to reuse the hidden implementation of the superclass, and the subclass
- SAP-ABAPD-d2s2: Your team wants to prevent a method of a class from being redefined in any subclass, and the reviewer asks whi
- SAP-ABAPD-d2s2: A reviewer notices that a method is declared abstract in an interface rather than in a class, and the interfac
- SAP-ABAPD-d2s2: Your team declares a private method abstract and the compiler rejects it, and the subclass of that class is de
- SAP-ABAPD-d2s2: Your reviewer asks how a call behaves when the method it calls is redefined in a subclass, and the reference v
- SAP-ABAPD-d2s2: Your team plans a class hierarchy in which the base class offers a common method and two subclasses specialise
- SAP-ABAPD-d2s2: A developer uses a reference variable typed with a subclass and assigns an object of the superclass to it, and
- SAP-ABAPD-d2s2: Your team has a class that is marked both abstract and final, and the reviewer asks which components of it can
- SAP-ABAPD-d2s2: A developer asks whether the instance constructor of a class can be redefined in a subclass, and the subclass 
- SAP-ABAPD-d2s3: Your team wants a contract that several unrelated classes can implement so that a consumer can handle them in 
- SAP-ABAPD-d2s3: A reviewer asks how many interfaces one class in an inheritance tree may implement, and how often an interface
- SAP-ABAPD-d2s3: Your developer wants to use a constant that an interface defines, without implementing that interface in the c
- SAP-ABAPD-d2s3: A developer includes one interface in another and then implements the outer interface in a class, and the inte
- SAP-ABAPD-d2s3: Your team compares the declaration options of an interface with those of a class, and the reviewer asks which 
- SAP-ABAPD-d2s3: Your consumer holds an interface typed reference and receives objects of two different classes that implement 
- SAP-ABAPD-d2s3: A class implements an interface whose method is declared with the addition DEFAULT and it does not implement t
- SAP-ABAPD-d2s3: Your developer implements an interface in a class and the compiler warns about a method that is not implemente
- SAP-ABAPD-d2s3: Your team publishes a global interface and the reviewer asks how it is declared, and the interface is implemen
- SAP-ABAPD-d2s3: A developer wants to call a method that a class implements from an interface, and the design is reviewed befor
- SAP-ABAPD-d2s3: Your architect compares an interface with an abstract class for a new design, and the interface is declared in
- SAP-ABAPD-d2s4: Your team asks which exceptions can be handled in an ABAP program and which ones always end the program, and t
- SAP-ABAPD-d2s4: Your reviewer asks why the syntax check of a method that raises a class-based exception complains about the ca
- SAP-ABAPD-d2s4: Your team sees that a method propagates an exception that was not declared in its interface, and the class is 
- SAP-ABAPD-d2s4: Your team wants an exception that a caller never has to declare because it can occur at practically any time, 
- SAP-ABAPD-d2s4: Your team writes a unit test for a class and the reviewer asks where the test code has to live so that it is t
- SAP-ABAPD-d2s4: Your team has a function group and wants to add ABAP Unit tests, and the child entity is part of the compositi
- SAP-ABAPD-d2s4: A test needs a stand-in for a class that the code under test calls, and the reviewer asks which framework to u
- SAP-ABAPD-d2s4: Your test needs to observe how the code under test calls its dependency, and the reviewer asks which term the 
- SAP-ABAPD-d2s4: Your team runs a coverage measurement and sees yellow shading on a line of the source code, and the numbering 
- SAP-ABAPD-d2s4: Your team wants the unit tests to be executed as part of the automated quality assurance of the landscape, and
- SAP-ABAPD-d2s4: Your team plans to run unit tests in a productive system during a release check, and the draft-enabled app is 
- SAP-ABAPD-d3s1: Your team connects the Eclipse IDE to a company system in SAP BTP ABAP environment and the reviewer asks which
- SAP-ABAPD-d3s1: A developer creates an ABAP Cloud project and the wizard asks for the service instance URL, and the wizard als
- SAP-ABAPD-d3s1: Your developer wants to find the places where a released API is used inside the project, and the reviewer asks
- SAP-ABAPD-d3s1: Your team wants to open a development object of a given type from any tree of the project, and the reviewer as
- SAP-ABAPD-d3s1: A developer has to insert a repeated code pattern and the reviewer asks which documented mechanism in ADT gene
- SAP-ABAPD-d3s1: Your developer has to turn the repeated code of a class into a separate method, and the reviewer asks which AD
- SAP-ABAPD-d3s1: Your developer has a call to a method that does not exist yet, and the reviewer asks which ADT feature generat
- SAP-ABAPD-d3s1: Your team works with a large project and the reviewer asks which repository trees ADT provides by default in t
- SAP-ABAPD-d3s1: A developer wants to see the structure of the class that is open in the editor and to jump to one of its membe
- SAP-ABAPD-d3s1: Your developer needs the details of a method parameter while coding in the editor, and the developer asks whic
- SAP-ABAPD-d3s1: Your reviewer asks how the developer activates the inactive objects of the project after a transport was impor
- SAP-ABAPD-d3s2: Your team finds an object that is still available as public API but should no longer be used, and the object i
- SAP-ABAPD-d3s2: Your team wants to release one of its own objects for use in cloud development across software component bound
- SAP-ABAPD-d3s2: Your developer wants to find every object that is released for use in cloud development across software compon
- SAP-ABAPD-d3s2: Your reviewer asks why the deprecated objects of a project are hidden from the standard repository tree, and t
- SAP-ABAPD-d3s2: Your team releases a development object and adds a comment that documents the release decision, and the review
- SAP-ABAPD-d3s2: Your reviewer asks which visibility you have to define when you release an object with the C0 or the C1 contra
- SAP-ABAPD-d3s2: Your team has to keep an ABAP Cloud object free of obsolete language elements, and the reviewer asks which lan
- SAP-ABAPD-d3s2: Your developer has to change the ABAP language version of a development object and the reviewer asks which aut
- SAP-ABAPD-d3s2: Your team compares the three ABAP language versions and the reviewer asks which one is intended for the key us
- SAP-ABAPD-d3s2: Your reviewer asks why your team may not use the internals of an SAP object that carries no release state in t
- SAP-ABAPD-d3s2: Your team has to find the objects that were released for remote consumption by an external system, and the rev
- SAP-ABAPD-d3s2: Your reviewer asks how the release state of a development object is shown in the Eclipse IDE, and the object i
- SAP-ABAPD-d3s3: Your developer debugs a business object and the session came back as non-exclusive, and the developer noticed 
- SAP-ABAPD-d3s3: Your developer wants to know how many exclusive debug sessions the system allows in parallel, and the reviewer
- SAP-ABAPD-d3s3: Your developer steps through a SELECT loop in a non-exclusive debug session and the program ends with a short 
- SAP-ABAPD-d3s3: Your developer adds a watchpoint to a large internal table during a debug session and the performance drops, a
- SAP-ABAPD-d3s3: Your team runs the ABAP Test Cockpit locally and the reviewer asks where the findings of the run are shown, an
- SAP-ABAPD-d3s3: Your quality manager wants to suppress a central ATC finding for an object that cannot be corrected in time, a
- SAP-ABAPD-d3s3: Your team has to decide where the code of a package is allowed to go, and the reviewer asks what the transport
- SAP-ABAPD-d3s3: Your developer created a development object in a package whose name starts with a dollar sign and the reviewer
- SAP-ABAPD-d3s3: Your reviewer asks which tool to use to see the unreleased transport requests of a user, and which one to edit
- SAP-ABAPD-d3s3: Your developer needs to know which transports carry a group of objects, and the reviewer asks which documented
- SAP-ABAPD-d3s3: Your developer has to find out which transports of a project still hold changes of the current user, and the o
- SAP-ABAPD-d3s3: Your developer debugs a program in Eclipse and the reviewer asks how the debug session is started, and the dev

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.

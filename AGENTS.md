# Working on linked.archi

[README.md](README.md) says how the site is built and released. These are the rules for what it says.

## Who reads it

The guides and cases are for architects and the people who work with them. They need no technical knowledge. Readers who
want the technical side are sent to [meta.linked.archi](https://meta.linked.archi/) and
[pub.linked.archi](https://pub.linked.archi/), from the closing section "Go deeper".

## The home page

It leads to the guides and cases first. It names three levels by what a reader should know already:

| Level | Leads to | What the page says |
|---|---|---|
| New to the subject | the guides | No technical knowledge needed. |
| Experienced architect | the cases | No technical knowledge needed. |
| Technical | meta.linked.archi | You should know some RDF, OWL and SHACL. Contains code. |

- The main buttons lead to a guide or a case.
- A link to meta.linked.archi stands in an element with the attribute `data-level="technical"`. That element says
  "technical" in words, because a colour or a symbol alone is easy to miss. The page on trademarks is the exception.

## A guide

- **Starts from a question an architect has**, and answers it before it explains anything else.
- **Says whom it is for**, under the title. An experienced reader is told where to go instead.
- **Shows no code.** RDF, ontology, query language and similar words stand in "Go deeper" only, with a plain
  explanation there.
- **Uses one example company.** VIO Group is the company of the ArchiMate guides and the practical guides. NordFreight
  Ferries is the company of "What is Linked.Archi?" and the TOGAF guides. Both are invented.
- **Has one exercise** that the reader can finish without help, in la-gram or on published documentation.
- **Says what the thing does not do.**
- **Takes about seven minutes to read.**

## Links

- The running text leads to other guides and cases, and to the publisher of a standard.
- In a table, the name of an element, a relationship, a kind of record or an artifact may lead to its definition on
  meta.linked.archi.
- Everything else that is technical goes into "Go deeper". A link to a page with code says "Contains code."

## Search engines and AI agents

- Every page has a title and a description of its own, because a search result often shows only these two. The title
  names the subject or the question. The description says what the reader gets.
- The structured data describes what the page shows. It holds no rating, review or question that a reader cannot find
  there.

## Facts and pictures

- A picture is a real output of the tools, or its caption says that it is a sketch.
- Counts, names and results are taken from the published model or definition, not from memory.
- The definitions of ArchiMate and TOGAF belong to The Open Group. Link to them. Don't rephrase them.
- A page that names ArchiMate or TOGAF says that it is a registered trademark of The Open Group. The home page also
  links to the full statement.
- Use invented companies and people only, and the reserved domains (`example.org`, `example.com`).

## Language

British English with Oxford spelling: organize, modelling, licence as a noun. Short sentences and ordinary words. No
superlatives.

## Before a change is finished

1. `npm test` passes.
2. `npm run links` passes when an outside address was added or changed.
3. The changed pages were looked at in a browser, at the width of a computer and of a phone.

Don't keep plans, drafts or working notes in this repository.

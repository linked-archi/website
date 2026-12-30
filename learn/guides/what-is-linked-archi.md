---
title: "What is Linked.Archi?"
summary: "Linked.Archi lets an architect record each thing once and use the same record in a diagram, a matrix and a document. It is a set of open-source tools and open definitions."
teaser: "Follow one application through a diagram, a matrix and a document."
next: architecture-model
action: "Rename one application in la-gram"
company: ferries
deeper:
  text: "Every record in the ferry model has a web address. Every connection is a short statement between two of these addresses, such as *Passenger sales depends on the Booking Engine*. Data written this way is called **linked data**. The format is RDF, an open standard, so other programs can read the file too."
  links: [ferries, core, introduction, building-blocks, tools, rediscovery]
---

A ferry company renames its booking system. The old name is on a diagram, in a spreadsheet and in a document that went to the board. Someone has to find all three and hope that there is no fourth.

What if the name were written down in one place?

## One record, three uses

NordFreight Ferries is an invented company. Its architecture has a record for the **NordFreight Booking Engine**. This is the same record in three places.

**In a diagram.** Which applications does it exchange information with?

![Application Communication Diagram. The Maintenance System leads to the Fleet Planner, the Fleet Planner to the Booking Engine, and the Booking Engine to the Finance ERP and the Port Check-in App.](../assets/togaf/application-communication-diagram.svg "Drawn by la-gram, the Linked.Archi modeller. An arrow says that one application communicates with another.")

**In a matrix.** Which part of the business depends on it?

![Application/Function Matrix. Passenger sales depends on the Booking Engine and the Port Check-in App. The row for Customer care is empty.](../assets/togaf/application-function-matrix.png "The same applications across the top, the company’s functions down the side. Each mark is a connection that was recorded once.")

**In a document.** What does the Architecture Definition Document say about it? These lines come from the document that Linked.Archi wrote from the records.

| Element | Description | Supports |
|---|---|---|
| Finance ERP | Accounting system. | Financial management |
| NordFreight Booking Engine | Web booking system, built in-house. | Booking and ticketing |
| Port Check-in App | Tablet application used at the terminals. | Check-in management |

Nobody copied the name from one to the next. Change the record and the diagram and the matrix show the new name at once. The document has it the next time it is generated.

## What do you record?

For each thing you write down three facts.

1. **What it is called.** NordFreight Booking Engine.
2. **What kind of thing it is.** An application, a goal, a business process. You choose the vocabulary. Linked.Archi has definitions for [ArchiMate](archimate.md), [TOGAF](togaf-adm.md), BPMN, C4 and others, and keeps the names each of them uses.
3. **What it is connected to.** Passenger sales depends on it. A managed database serves it.

The diagrams, the matrices and the documents all read these facts.

## What are the parts?

| You want to | Use |
|---|---|
| Draw and edit a model in the browser | **la-gram**, the modeller |
| Let others read the model as web pages | **rdf2docs** |
| Write a document from the records | **la-generate** |
| Bring in what you already have | The **converters**. They read ArchiMate models, BPMN processes, C4 diagrams from Structurizr, and the catalogues of LeanIX and Backstage. |

You can start with one of them. la-gram opens in a browser and needs no installation, so the guides here begin with it. The other three are run from a command line. Ask a technical colleague to set them up once.

## Try it in Linked.Archi

[Open the ferry company in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/togaf-ferries/togaf-ferries-model.ttl)

1. The diagram you saw above opens. Double-click **NordFreight Booking Engine**, type a new name and press Enter.
2. At the top, choose **Application/Function Matrix** from the list of views.
3. Read the column headings. Where is the booking engine now?

<details class="answer">
<summary>What should you see?</summary>

The matrix has a column with your new name, and Passenger sales still depends on it. You changed one record. Nothing was copied, so nothing was left behind.

Your change stays in your browser. The published example is not affected.

</details>

## What does it not do?

- **It does not know whether a record is true.** If nobody recorded that Customer care uses a telephone system, the matrix shows an empty row. An empty row is a question to ask.
- **It does not collect the facts for you.** The converters bring in what other tools hold. Somebody still has to say which records describe the same thing.
- **It is not finished.** The TOGAF definitions, for example, are published as a draft.

If you know ArchiMate, continue with [ArchiMate viewpoints](archimate-viewpoints.md). If you work with TOGAF, read [what an architect records in TOGAF](togaf-records.md).

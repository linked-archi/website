---
title: "TOGAF catalogs, matrices and diagrams"
summary: "In TOGAF a catalog is a list, a matrix is a grid and a diagram is a picture. Each has a name and most belong to one phase of the work. This page shows one of each and lists all 73."
teaser: "Tell a catalog from a matrix and find the one that answers your question."
next: architecture-repository
action: "Read two matrices in la-gram"
company: ferries
deeper:
  text: "Every artifact has a definition with a web address, and the names in the tables lead to them. The documents come from templates that are published in the same way. Each section of a template asks the model a question, and the answer becomes the text."
  links: [ferries, togaf-artifacts, togaf-templates, templates, togaf-guide, stakeholder-views]
---

The head of Passenger Services asks which applications passenger sales depends on. Do you send a list, a table or a drawing? TOGAF has a name for each, and calls all of them **artifacts**.

## One question, three forms

**A catalog is a list.** It answers “what do we have?” These are lines from NordFreight’s *Application Portfolio Catalog*.

| Application | What it is |
|---|---|
| Finance ERP | Accounting system. |
| Fleet Planner | Planning tool for vessels and schedules. |
| Maintenance System (legacy) | Maintenance records, on a system of 2009. |
| NordFreight Booking Engine | Web booking system, built in-house. |
| Port Check-in App | Tablet application used at the terminals. |

**A matrix sets two lists against each other.** It answers “which of these goes with which of those?”

![Application/Function Matrix. Five applications across the top, five functions down the side. The row for Customer care is empty.](../assets/togaf/application-function-matrix.png "The Application/Function Matrix as la-gram shows it. Nobody filled it in. Each mark is a connection recorded once.")

**A diagram shows how things hang together.** It answers “what leads to what?”

![Application Communication Diagram with five applications in a chain.](../assets/togaf/application-communication-diagram.svg "The Application Communication Diagram of the same five applications.")

The same five applications are in all three. Which one answers the question from Passenger Services? The matrix does. Anyone can read the row *Passenger sales* without knowing a notation.

## The 73, by phase

These are the artifacts in Linked.Archi’s definitions for the 10th Edition, by the phase of the [ADM](togaf-adm.md) they belong to.

| Phase | Catalogs | Matrices | Diagrams |
|---|---|---|---|
| [Preliminary](https://meta.linked.archi/togaf/viewpoints#PreliminaryPhaseVPs) | 1 | – | – |
| [A · Architecture Vision](https://meta.linked.archi/togaf/viewpoints#PhaseAVPs) | 1 | – | 5 |
| [B · Business Architecture](https://meta.linked.archi/togaf/viewpoints#PhaseBVPs) | 11 | 5 | 13 |
| [C · Data Architecture](https://meta.linked.archi/togaf/viewpoints#PhaseCDataVPs) | 1 | 2 | 6 |
| [C · Application Architecture](https://meta.linked.archi/togaf/viewpoints#PhaseCAppVPs) | 2 | 4 | 8 |
| [D · Technology Architecture](https://meta.linked.archi/togaf/viewpoints#PhaseDVPs) | 2 | 1 | 5 |
| [E · Opportunities and Solutions](https://meta.linked.archi/togaf/viewpoints#PhaseEVPs) | 1 | 2 | 2 |
| [F · Migration Planning](https://meta.linked.archi/togaf/viewpoints#PhaseFVPs) | – | 2 | – |
| [Requirements Management](https://meta.linked.archi/togaf/viewpoints#RequirementsManagementVPs) | 1 | – | – |

The name of each phase leads to the definitions of its artifacts. The Business Capability Map and the Value Stream Map belong to Phases A and B and are counted in both. The definitions list them under Phase A. TOGAF lists no artifacts for Phases G and H.

<details class="answer">
<summary>Show all the names</summary>

**Preliminary Phase.** Principles Catalog.

**Phase A.** *Catalog:* Stakeholder. *Diagrams:* Business Capability Map, Business Model, Solution Concept, Value Chain, Value Stream Map.

**Phase B.** *Catalogs:* Business Capabilities, Business Glossary, Business Service/Function, Contract/Measure, Driver/Goal/Objective, Location, Organization/Actor, Process/Event/Control/Product, Role, Value Stream, Value Stream Stages. *Matrices:* Actor/Role, Business Interaction, Capability/Organization, Strategy/Capability, Value Stream/Capability. *Diagrams:* Business Capability Map, Business Event, Business Footprint, Business Service/Information, Business Use-Case, Functional Decomposition, Goal/Objective/Business Service, Information Map, Organization Decomposition, Organization Map, Process Flow, Product Lifecycle, Value Stream Map.

**Phase C, data.** *Catalog:* Data Entity/Data Component. *Matrices:* Application/Data, Data Entity/Business Function. *Diagrams:* Conceptual Data, Data Dissemination, Data Lifecycle, Data Migration, Data Security, Logical Data.

**Phase C, applications.** *Catalogs:* Application Portfolio, Interface. *Matrices:* Application Interaction, Application/Function, Application/Organization, Role/Application. *Diagrams:* Application Communication, Application Migration, Application Use-Case, Application and User Location, Enterprise Manageability, Process/Application Realization, Software Distribution, Software Engineering.

**Phase D.** *Catalogs:* Technology Portfolio, Technology Standards. *Matrix:* Application/Technology. *Diagrams:* Environments and Locations, Network and Communications, Networked Computing/Hardware, Platform Decomposition, Processing.

**Phase E.** *Catalog:* Implementation Factor. *Matrices:* Architecture Definition Increments Table, Consolidated Gaps, Solutions, and Dependencies. *Diagrams:* Benefits, Project Context.

**Phase F.** *Matrices:* Business Value and Risk, Transition Architecture State Evolution Table.

**Requirements Management.** Requirements Catalog.

</details>

## Which ones do I need?

The ones that answer a question somebody has asked. The ferry company fills 20 and could manage with these five.

| Somebody asks | Artifact |
|---|---|
| What are we trying to achieve? | [Driver/Goal/Objective Catalog](https://meta.linked.archi/togaf/viewpoints#DriverGoalObjectiveCatalog) |
| Which applications do we have? | [Application Portfolio Catalog](https://meta.linked.archi/togaf/viewpoints#ApplicationPortfolioCatalog) |
| Who depends on this application? | [Application/Function Matrix](https://meta.linked.archi/togaf/viewpoints#ApplicationFunctionMatrix) |
| What does it run on? | [Application/Technology Matrix](https://meta.linked.archi/togaf/viewpoints#ApplicationTechnologyMatrix) |
| Which project serves which goal? | [Benefits Diagram](https://meta.linked.archi/togaf/viewpoints#BenefitsDiagram) |

## Artifacts and deliverables

A **deliverable** is a document that somebody reviews and agrees to. Artifacts go into it. Linked.Archi has templates for five of TOGAF’s deliverables: the Architecture Vision, the Architecture Definition Document, the Architecture Requirements Specification, the Architecture Roadmap and the Implementation Governance Model.

These lines are from NordFreight’s Architecture Roadmap. A program wrote them from the records.

| Work package | Description | Depends on |
|---|---|---|
| Fuel monitoring programme | Meters on every vessel and a monthly fuel report. | |
| Maintenance system replacement | Replace the maintenance system of 2009. | |
| Mobile booking app | Booking and changes on a phone. | |
| Self-service check-in | Passengers check in themselves from the booking. | Mobile booking app |

## Try it in Linked.Archi

[Open the ferry company in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/togaf-ferries/togaf-ferries-model.ttl)

1. At the top, choose **Application/Function Matrix** from the list of views. Which row is empty?
2. Choose **Application/Technology Matrix**. Which application has an empty row there?
3. Say what each empty row might mean. Think of two explanations for each.

<details class="answer">
<summary>Compare your reading</summary>

**Customer care** has no application. Perhaps the team works by telephone. Perhaps it uses a tool that nobody has recorded.

The **Maintenance System (legacy)** has nothing recorded that it runs on. It certainly runs on something. For a system of 2009 it would be good to know what.

</details>

## What does not work well yet?

- In la-gram a catalog lists the names and descriptions well, and then prints web addresses where it should name the connected records. Use the matrices for connections.
- A matrix can open with no marks at all, because la-gram reads it from row to column and a connection may run the other way. The Role/Application Matrix does. Swap *Rows* and *Columns* above the grid and the marks appear.
- Of the five documents only the Roadmap reads cleanly today. Its section on transition architectures stays empty, because there is no kind of record to fill it.

The artifacts are described in the TOGAF Standard, in the part called Architecture Content. Start from [The Open Group’s TOGAF page](https://www.opengroup.org/togaf).

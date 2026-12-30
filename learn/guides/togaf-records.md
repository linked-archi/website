---
title: "What does an architect record in TOGAF?"
summary: "TOGAF names 36 kinds of thing worth recording, from a goal to a piece of technology, and says how they connect. This page shows them all and then follows one application."
teaser: "See the 36 kinds of record and follow one application through them."
next: togaf-artifacts
action: "Follow the booking engine in la-gram"
company: ferries
deeper:
  text: "Linked.Archi publishes TOGAF’s metamodel as an ontology. Each kind of record and each kind of connection has a definition and a web address, under the name that the standard gives it. A model refers to these addresses, so a program knows a goal from a principle."
  links: [ferries, togaf, togaf-domains, togaf-guide, relationships, technical-capabilities]
---

An architect joins NordFreight Ferries and asks what to write down. Everything? Only the applications? Whatever the last architect kept in a spreadsheet?

TOGAF has an answer that you can put on one page. It calls a kind of record an *entity*, and the page its *Enterprise Metamodel*.

## The kinds of record

![TOGAF’s enterprise metamodel. Panels for principles and requirements, motivation, business, data, application, technology and realization, each with its kinds of record as white boxes.](../assets/togaf/enterprise-metamodel.svg "Drawn by Linked.Archi after Figure 2-1 of the TOGAF Standard, Architecture Content. White boxes are the 36 kinds of record. The nine dashed boxes are part of the figure and have no kind of record of their own.")

Read it from top to bottom. Principles and requirements come first, then what the organization wants, then the business, its data, its applications and its technology. The work that changes all of this is at the bottom. The yellow frame around everything is Architecture Change Management, Phase H of the cycle.

The panels have the colours of the phases in the [ADM cycle](togaf-adm.md). Phase B is about the blue panel, Phase C about the green ones.

Catalogs, matrices, diagrams and documents are not in the picture. They are [made from these records](togaf-artifacts.md).

## Where do I start?

Not with all 36. The ferry company uses 23, and a first version can do with fewer. Begin with a question that people ask you.

| Question | Kind of record | At NordFreight |
|---|---|---|
| What do we want? | [Goal](https://meta.linked.archi/togaf/onto#Goal), [Objective](https://meta.linked.archi/togaf/onto#Objective) | *Grow digital sales*, *70% of bookings online by end 2027* |
| What does the business do? | [Function](https://meta.linked.archi/togaf/onto#Function) | *Passenger sales* |
| What does a customer get from it? | [Business Service](https://meta.linked.archi/togaf/onto#BusinessService) | *Ticket sales* |
| Who does it? | [Organization Unit](https://meta.linked.archi/togaf/onto#OrganizationUnit), [Role](https://meta.linked.archi/togaf/onto#Role) | *Passenger Services*, *Booking agent* |
| What do they need to know? | [Data Entity](https://meta.linked.archi/togaf/onto#DataEntity) | *Booking*, *Passenger*, *Payment* |
| Which software helps? | [Physical Application Component](https://meta.linked.archi/togaf/onto#PhysicalApplicationComponent) | *NordFreight Booking Engine* |
| What does it run on? | [Physical Technology Component](https://meta.linked.archi/togaf/onto#PhysicalTechnologyComponent) | *Managed container platform* |
| What are we changing? | [Work Package](https://meta.linked.archi/togaf/onto#WorkPackage) | *Maintenance system replacement* |

The name of each kind of record leads to its definition on Linked.Archi’s reference site.

## One application and what it is connected to

A list of applications tells you what you have. The connections tell you what would happen if one of them went away.

![The NordFreight Booking Engine in the middle. Passenger sales, the Booking agent and Passenger Services depend on it, and the principle Cloud first is linked to it. It depends on Booking data, is served by two technology components and realizes the logical component Booking and ticketing.](../assets/togaf/booking-engine.svg "Drawn by la-gram, the modelling tool of Linked.Archi, from the example. Each box names its kind of record and has the colour of its panel in the picture above.")

Start at the engine.

- **Upwards** is what would notice. Passenger sales, the Booking agent and Passenger Services *depend on* the engine. Those are the dashed arrows. The plain line says that the principle Cloud first *is associated with* it.
- **Downwards** is what it needs, and what it is for. It *is served by* a database and a container platform. It *depends on* the Booking data. It *realizes* the logical component Booking and ticketing, which the next section explains.

*Is served by* and *realizes* are TOGAF’s own names. The other two are general ones.

Nobody drew these lines. When two records are put on a diagram, la-gram shows the connection that was recorded between them.

## Logical and physical: the job and the product

TOGAF keeps two kinds of application component apart, and it is worth the effort.

- **Booking and ticketing** is a *logical* component. It is a job that some application has to do.
- **NordFreight Booking Engine** is a *physical* component. It is the product that does the job today.

If the company buys another product, the job stays and the engine goes. You can also have a job with no product. NordFreight has a logical component called *Customer loyalty*, and nothing does that job yet. Technology components are divided in the same way.

## Try it in Linked.Archi

[Open the ferry company in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/togaf-ferries/togaf-ferries-model.ttl)

1. Click the **NordFreight Booking Engine**.
2. Below the drawing, choose **Analysis**. You get a list of 13 connections. The picture above shows eight of them. An arrow to the right leads from the engine to something else. An arrow to the left leads to the engine.
3. The engine will be down on Sunday. Whom do you tell? Which data can nobody look up?

<details class="answer">
<summary>Check your list</summary>

- **People:** Passenger Services and the booking agents.
- **Work:** Passenger sales.
- **Applications:** the Fleet Planner, the Port Check-in App and the Finance ERP exchange information with it. Ask each owner whether a day without it matters.
- **Data:** Booking, Passenger and Payment.

</details>

## What should you know about this example?

- TOGAF lists an Application/Function matrix, but its metamodel names no connection between a function and an application. The example uses a general one, “depends on”. Between its 86 records there are 106 connections: 61 carry one of TOGAF’s names and 45 are general.
- The example does not say who wrote a record or when. Keep both in yours, so that the next reader knows whom to ask.

The kinds of record are defined in the TOGAF Standard, in the part called Architecture Content. Start from [The Open Group’s TOGAF page](https://www.opengroup.org/togaf).

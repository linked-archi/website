---
title: "What is ArchiMate?"
summary: "ArchiMate is a visual language for describing enterprise architecture. Its symbols and relationship names help people read a diagram the same way."
teaser: "Read one picture from a customer’s booking down to the server."
action: "Follow the price in la-gram"
next: archimate-elements-and-relationships
deeper:
  text: "Linked.Archi publishes ArchiMate 4 and 3.2 as ontologies. An **ontology** says which kinds of thing there are and how they may be connected. Each kind has a web address, and a model refers to that address. This is how a program can tell an application from a service."
  links: [quote, archimate4, archimate3, archimate-guide, archimate-versions, la-gram, archi]
---

Imagine that two architects draw an arrow between a shop and a pricing system. One means “sends a request”. The other means “provides a service”. They might draw the arrows in opposite directions and both be right.

ArchiMate gives each relationship a name, a direction and a line of its own. The request is a *flow*, a dashed arrow from the shop to the pricing system. The service is *serving*, a solid arrow from the pricing system to the shop. A reader can see which of the two was meant.

## One picture, from the booking to the server

The fictional VIO Group sells holidays. This is what stands behind the price that a customer is quoted.

![ArchiMate diagram. Customer Operations carries out Book Holiday Package, which produces a Holiday quote. The Pricing Service serves that process. The Pricing Engine realizes the service and reads the price rules. An application cluster serves the Pricing Engine.](../assets/archimate/from-the-booking-to-the-server.svg "Drawn by la-gram, the modelling tool of Linked.Archi, from an ArchiMate 4 model.")

Start at the top left.

- **Customer Operations** is the department that takes the booking.
- **Book Holiday Package** is the work it does. On the way, a **Holiday quote** is written for the customer.
- The work needs a price. The **Pricing Service** supplies one.
- The **Pricing Engine** is the software behind that service. It reads the **Price rules**.
- The **Application cluster** is what the software runs on.

The small icon in the corner says which kind of element a box is: a figure for an actor, an arrow for a process, a cube for a node. The colour is a convention. Here yellow is business, blue is software, green is technology, and beige is shared by all of them.

The lines tell you as much as the boxes do. This picture has four kinds.

| On the diagram | Name | In this picture |
|---|---|---|
| Solid, a dot at the start and a filled arrow | [Assignment](https://meta.linked.archi/archimate4/onto#Assignment) | Customer Operations **does** the booking. |
| Dotted, an open arrow | [Access](https://meta.linked.archi/archimate4/onto#Access) | The booking **writes** the quote. The engine **reads** the price rules. The arrow follows the information, so it points at the engine. |
| Solid, an open arrow | [Serving](https://meta.linked.archi/archimate4/onto#Serving) | The cluster **is there for** the engine, and the service for the booking. |
| Dotted, an open triangle | [Realization](https://meta.linked.archi/archimate4/onto#Realization) | The engine **provides** the service. |

<details class="answer">
<summary>The cluster stops tonight. Which work stops with it?</summary>

Follow the arrows up. The Pricing Engine stops, then the Pricing Service has nothing behind it, and Customer Operations cannot give a customer a price. One picture took you from a server to a department.

</details>

## The language on one page

ArchiMate 4 sorts its elements into seven **domains**. Each has a question that it helps you answer.

| Domain | Ask | In the holiday example |
|---|---|---|
| [Motivation](https://meta.linked.archi/archimate4/tax#MotivationDomain) | Why are we doing this? | ![Goal: Customers can compare prices](../assets/archimate/element-goal.svg) |
| [Strategy](https://meta.linked.archi/archimate4/tax#StrategyDomain) | What must we be able to do? | ![Capability: Pricing and Yield](../assets/archimate/element-capability.svg) |
| [Business](https://meta.linked.archi/archimate4/tax#BusinessDomain) | Who is involved, and what do they handle? | ![Business actor: Customer Operations](../assets/archimate/element-business-actor.svg) |
| [Common](https://meta.linked.archi/archimate4/tax#CommonDomain) | What is done, and what is offered? | ![Process: Book Holiday Package](../assets/archimate/element-process.svg) |
| [Application](https://meta.linked.archi/archimate4/tax#ApplicationDomain) | Which software and data do we use? | ![Application component: Pricing Engine](../assets/archimate/element-application-component.svg) |
| [Technology](https://meta.linked.archi/archimate4/tax#TechnologyDomain) | What does it run on? | ![Node: Application cluster](../assets/archimate/element-node.svg) |
| [Implementation and Migration](https://meta.linked.archi/archimate4/tax#ImplementationAndMigrationDomain) | Which project changes it? | ![Work package: Retire Reservation Platform](../assets/archimate/element-work-package.svg) |

You rarely need all seven at once. The booking picture uses four: Business, Common, Application and Technology.

## ArchiMate 3.2 or 4?

The Open Group released ArchiMate 4 in April 2026. Many models and tools still use version 3.2, and you will meet both.

The difference you notice first is in the beige boxes. Version 3.2 has a business service, an application service and a technology service, each in the colour of its layer. It divides processes, functions and events in the same way. Version 4 has one **service**, one **process**, one **function** and one **event**. In a 3.2 model the Pricing Service is a blue *application service*. In the booking picture it is a plain service.

The way you read a diagram stays the same. These guides use version 4.

## Try it in Linked.Archi

[Open the holiday quote in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/holiday-quote/holiday-quote.ttl)

1. The picture from this page opens. Click the **Pricing Engine**.
2. Below the drawing, choose **Appears in views**. The same box is used in six pictures.
3. Choose **Who uses the price?** and read the arrows that leave the Pricing Service.

<details class="answer">
<summary>Which three applications use the price?</summary>

Web Shop, Dynamic Packaging Engine and Reservation Platform. The first picture was about the booking, so it left them out. The model knew about them all the time.

</details>

## How does ArchiMate relate to TOGAF?

ArchiMate is a language for showing an architecture. The [TOGAF Architecture Development Method](togaf-adm.md) is a way of working on one. You can use either without the other. Many organizations use both, and [The Open Group explains how they fit together](https://help.opengroup.org/hc/en-us/articles/32115987894930-How-the-ArchiMate-Language-and-the-TOGAF-Standard-Complement-Each-Other).

The definitions of the language are in The Open Group’s own publication. Start from its [overview of ArchiMate](https://www.opengroup.org/archimate-forum/archimate-overview).

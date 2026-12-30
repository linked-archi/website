---
title: "ArchiMate elements and relationships"
summary: "You can draw a useful ArchiMate diagram with fourteen kinds of element and seven relationships. This page shows each one as it looks on a diagram and says when to reach for it."
teaser: "Choose the right box and the right line for what you want to say."
action: "Draw a line that ArchiMate refuses"
next: archimate-viewpoints
deeper:
  text: "In the file, *serves* is a statement from one element to another, and a program can follow it. The same relationship can also be a record of its own, with a name, a source and a date. The rules that la-gram checked in the exercise are published too, so other tools can use them."
  links: [quote, archimate4-parts, relationships, custom-relationships, reification]
---

You know what you want to draw. There is a team, the work it does, the software it uses and the machine underneath. ArchiMate 4 offers 42 kinds of element. Which one is it?

Start from what you want to say. The examples come from one holiday quote at the fictional VIO Group.

## Which element do I need?

**Why something changes**

| You want to show | Element | On a diagram |
|---|---|---|
| A result that somebody wants | [Goal](https://meta.linked.archi/archimate4/onto#Goal) | ![Customers can compare prices](../assets/archimate/element-goal.svg) |
| Something the change has to do | [Requirement](https://meta.linked.archi/archimate4/onto#Requirement) | ![Show the price per traveller and the total](../assets/archimate/element-requirement.svg) |
| Something the organization must be able to do | [Capability](https://meta.linked.archi/archimate4/onto#Capability) | ![Pricing and Yield](../assets/archimate/element-capability.svg) |
| The project that makes the change | [Work package](https://meta.linked.archi/archimate4/onto#WorkPackage) | ![Retire Reservation Platform](../assets/archimate/element-work-package.svg) |

**Who does what**

| You want to show | Element | On a diagram |
|---|---|---|
| A person, a department or a company | [Business actor](https://meta.linked.archi/archimate4/onto#BusinessActor) | ![Customer Operations](../assets/archimate/element-business-actor.svg) |
| The part somebody plays | [Role](https://meta.linked.archi/archimate4/onto#Role) | ![Travel agent](../assets/archimate/element-role.svg) |
| Work that has a result | [Process](https://meta.linked.archi/archimate4/onto#Process) | ![Book Holiday Package](../assets/archimate/element-process.svg) |
| Something that happens and sets work off | [Event](https://meta.linked.archi/archimate4/onto#Event) | ![Customer asks for a change](../assets/archimate/element-event.svg) |
| What the work is about | [Business object](https://meta.linked.archi/archimate4/onto#BusinessObject) | ![Holiday quote](../assets/archimate/element-business-object.svg) |
| What is offered to others | [Service](https://meta.linked.archi/archimate4/onto#Service) | ![Pricing Service](../assets/archimate/element-service.svg) |

**What it runs on**

| You want to show | Element | On a diagram |
|---|---|---|
| A piece of software | [Application component](https://meta.linked.archi/archimate4/onto#ApplicationComponent) | ![Pricing Engine](../assets/archimate/element-application-component.svg) |
| Data that the software handles | [Data object](https://meta.linked.archi/archimate4/onto#DataObject) | ![Price rules](../assets/archimate/element-data-object.svg) |
| Where software runs | [Node](https://meta.linked.archi/archimate4/onto#Node) | ![Application cluster](../assets/archimate/element-node.svg) |
| Software that other software needs, such as a database | [System software](https://meta.linked.archi/archimate4/onto#SystemSoftware) | ![Relational database](../assets/archimate/element-system-software.svg) |

The left column says when to reach for an element. What each one means exactly is for the standard to say. The name of each element leads to its page on Linked.Archi’s reference site, which has a link to the standard’s own text.

## Which relationship do I need?

Say the sentence first. Then pick the line.

| Your sentence | Relationship | On a diagram |
|---|---|---|
| Customer Operations **is part of** VIO Group. | [Composition](https://meta.linked.archi/archimate4/onto#Composition) | ![A line with a filled diamond at VIO Group](../assets/archimate/relationship-composition.svg) |
| The travel agent **does** the booking. | [Assignment](https://meta.linked.archi/archimate4/onto#Assignment) | ![A line with a dot at the travel agent and an arrow at the booking](../assets/archimate/relationship-assignment.svg) |
| The engine **provides** the service. | [Realization](https://meta.linked.archi/archimate4/onto#Realization) | ![A dotted line with an open triangle at the service](../assets/archimate/relationship-realization.svg) |
| The service **is there for** the shop. | [Serving](https://meta.linked.archi/archimate4/onto#Serving) | ![A solid line with an open arrow at the shop](../assets/archimate/relationship-serving.svg) |
| The booking **writes** the quote. | [Access](https://meta.linked.archi/archimate4/onto#Access) | ![A dotted line with an open arrow at the quote](../assets/archimate/relationship-access.svg) |
| The request **starts** the change. | [Triggering](https://meta.linked.archi/archimate4/onto#Triggering) | ![A solid line with a filled arrow at Amend Booking](../assets/archimate/relationship-triggering.svg) |
| The orchestrator **passes** bookings **to** the lakehouse. | [Flow](https://meta.linked.archi/archimate4/onto#Flow) | ![A dashed line with a filled arrow at the lakehouse](../assets/archimate/relationship-flow.svg) |

ArchiMate has four more: aggregation, association, influence and specialization. Association is the one to use when two things have to do with each other and you cannot say more yet.

## Three pairs that are easy to mix up

**The engine and its service.** The Pricing Engine is software that VIO could replace next year. The Pricing Service is what the shop counts on. If you draw the shop straight to the engine, you have to redraw it when the engine goes.

**Serving and a request.** The shop asks the Pricing Service for a price, so a diagram of messages would start at the shop. Serving points the other way, to whoever benefits.

**Triggering and flow.** Triggering says what happens next. Flow says what is handed over. A booking can be passed to the lakehouse without anything having to wait for it.

## Try it in Linked.Archi

[Open the holiday quote in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/holiday-quote/holiday-quote.ttl)

1. At the top, choose **Seven relationships** from the list of views. You get the seven lines from this page.
2. Click a line. Its name is below the drawing, beside **Relationship**. Try to name the next one before you click it.
3. Now make a mistake. In the **Palette** on the right, search for **Serving** and select it. Click **Holiday quote**, then **Web Shop**.

<details class="answer">
<summary>What happens?</summary>

la-gram draws nothing and says: “Serving is not permitted from Business Object to Application Component. Permitted: Association, Directed Association.”

ArchiMate defines which relationships may join two elements. la-gram checks that while you draw. It cannot check whether the shop really uses the Pricing Service. For that you have to ask somebody.

</details>

The standard’s own overview is on [The Open Group’s site](https://www.opengroup.org/archimate-forum/archimate-overview).

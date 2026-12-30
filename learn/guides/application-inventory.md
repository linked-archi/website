---
title: "How to create an application inventory"
summary: "An application inventory is a list of the software an organization uses. A useful first version tells you what each application does, who looks after it and where to check the facts."
teaser: "Build a list of applications and owners from two sources."
next: application-dependencies
action: "Get the inventory in Linked.Archi"
example: inventory
question: "Which applications produce a holiday quote, and who owns them?"
deeper:
  text: "An application is an *application component* in ArchiMate, a *system* or a *component* in Backstage and an *application* in LeanIX. Linked.Archi publishes the terms of all three. A separate record says which entries stand for the same application."
  links: [query, archimate3, backstage, leanix, use-cases, time]
---

A product manager wants to add an airline. Who should help test the first holiday quote? Start with one task and build the list you need for that meeting.

## 1. Set the boundary

Start when two people choose a flight and a hotel. Stop when they see one price for the trip. Payment and booking confirmation come later.

The application that puts the trip together is called the **Dynamic Packaging Engine**. In the [Linked.Archi catalogue entry for this application](https://linked-archi.github.io/rdf2docs/vio/backstage/vio-catalog/element/component/default/dynamic-packaging-service/index.html), look for **Consumes api**. An API is an interface that lets one application use a service from another. Here the packaging application uses three of them.

| What it needs | Which application supplies it |
|---|---|
| Flight availability | Flight Inventory Connector |
| Room availability | Inventory Hub |
| Price | Pricing Engine |

You now have four applications. The Pricing Service is the way other applications obtain a price from the Pricing Engine. Counting the service as an application would add a fifth row by mistake.

## Try it in Linked.Archi

The model records the three service providers. The service catalogue records their teams. Linked.Archi combines both sources into one list. This is the list to take to the meeting.

<!-- results -->

Four applications need **three teams**. Two applications share the Inventory and Contracting Team. You can now invite one representative and ask them to demonstrate both availability checks.

## 2. Make the list useful beyond the meeting

The two-column result answers the original question. Add purpose, source and date if you plan to maintain an inventory. Here is a completed row from the [practice workbook](../assets/vio-workbook.xlsx).

| Field | Example |
|---|---|
| Local identifier | A01 |
| Application | Dynamic Packaging Engine |
| Purpose | Combines flights and hotels into a package |
| Responsible team | Booking Domain Team |
| Source records | P1 for purpose and T1 for team |
| Date checked | 28 December 2026 |

Open **Sources** in the workbook. Use the records to complete **Inventory** for A02 Pricing Engine, A03 Inventory Hub and A04 Flight Inventory Connector. Write down what each one does. Put the Pricing Service under **Related service**.

## 3. Check your inventory

Compare with **Inventory answer**. If an owner is missing in your own records, keep the application in the list and mark the owner as “To confirm”. A search that requires an owner, like the one above, can miss unassigned applications. Compare its results against the original application list.

Next, [draw the three dependencies](application-dependencies.md) to show why those teams belong in the meeting.

---
title: "ArchiMate viewpoints"
summary: "A viewpoint settles whom a diagram is for and what it may show. One model can then answer a sponsor, an application owner and an operations team, each with a picture of their own."
teaser: "Give three readers three pictures of the same change."
action: "Rename the engine in la-gram"
next: application-dependencies
deeper:
  text: "A viewpoint is published as a record as well. It names its readers, their concerns and the kinds of element that belong in the view. la-gram reads that record to fill the palette."
  links: [quote, archimate4-viewpoints, archimate-guide, names, stakeholder-views]
---

VIO Group wants to show the price per traveller beside the total. Three people ask you about it on the same day. Do you draw one diagram that answers all three?

You could. It would have everything in it, and each of them would look for their part.

## Three readers, three pictures

**The sponsor asks why we are doing this.**

![The Pricing Engine realizes the requirement to show the price per traveller and the total, which realizes the goal that customers can compare prices.](../assets/archimate/why-change-the-price.svg "Viewpoint: Requirements Realization. Read it from right to left: the goal, what it asks for, and the software that has to do it.")

**The owner of the pricing software asks who else would notice.**

![The Pricing Engine realizes the Pricing Service, which serves the Web Shop, the Dynamic Packaging Engine and the Reservation Platform.](../assets/archimate/who-uses-the-price.svg "Viewpoint: Application Cooperation. Three applications use the price, so three owners have something to test.")

**The operations team asks what it runs on.**

![The Pricing Engine and the Dynamic Packaging Engine both run on an application cluster. A relational database inside the cluster serves the Pricing Engine.](../assets/archimate/what-does-the-pricing-software-run-on.svg "Viewpoint: Technology Usage. The packaging software shares the cluster, so a restart concerns both.")

The Pricing Engine is in all three. It was recorded once.

## Model, view, viewpoint, diagram

People use these words for the same thing. It helps to keep them apart.

| Word | In this example |
|---|---|
| **Model** | Everything recorded about the holiday quote: 30 elements and the relationships between them. |
| **View** | *Who uses the price?* One selection from the model that answers one question. |
| **Viewpoint** | *Application Cooperation*. The agreement behind such a view: who reads it, what they want to know and which elements belong in it. |
| **Diagram** | One way to show a view. A matrix or a list is another. |

So a viewpoint is chosen before you draw. The view is what you get when you apply it to VIO.

## Which viewpoint should I choose?

Write down the reader’s question. ArchiMate suggests a viewpoint for most of the usual ones, and you may define your own.

| The reader asks | ArchiMate viewpoint |
|---|---|
| Why are we doing this? | [Requirements Realization](https://meta.linked.archi/archimate4/viewpoints#RequirementsRealizationViewpoint) |
| Which abilities does it touch? | [Capability Map](https://meta.linked.archi/archimate4/viewpoints#CapabilityMapViewpoint) |
| Which applications work together? | [Application Cooperation](https://meta.linked.archi/archimate4/viewpoints#ApplicationCooperationViewpoint) |
| What stands behind this service? | [Service Realization](https://meta.linked.archi/archimate4/viewpoints#ServiceRealizationViewpoint) |
| What does the software run on? | [Technology Usage](https://meta.linked.archi/archimate4/viewpoints#TechnologyUsageViewpoint) |
| Which project changes what? | [Implementation and Migration](https://meta.linked.archi/archimate4/viewpoints#ImplementationAndMigrationViewpoint) |
| Can I see all of it, top to bottom? | [Layered](https://meta.linked.archi/archimate4/viewpoints#LayeredViewpoint) |

If a diagram needs two rows of this table, consider drawing two diagrams.

## Try it in Linked.Archi

Two pictures of the same engine should agree. Check that they do.

[Open the holiday quote in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/holiday-quote/holiday-quote.ttl)

1. Double-click the **Pricing Engine**, type **Price Calculator** and press Enter.
2. At the top, choose **Who uses the price?** from the list of views.
3. Look at the field beside that list. It names the viewpoint. The **Palette** on the right offers only the elements that this viewpoint uses.

<details class="answer">
<summary>What is the engine called now?</summary>

Price Calculator, in this view and in the other five that show it. With separate drawings you would have five more to correct.

</details>

## What can still go wrong?

A picture that you export is a copy. It keeps the old name in last month’s slides. Before you pass on a saved image, write the date on it and say where the model is.

A tidy view can also mislead. *Who uses the price?* shows three applications because three are recorded. Ask the owner of the pricing software whether there is a fourth.

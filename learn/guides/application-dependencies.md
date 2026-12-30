---
title: "How to draw an application dependency diagram"
summary: "An application dependency diagram shows what one application needs from another. In this example you’ll draw the connection between an application, a pricing service and the software that supplies it."
teaser: "Connect a provider, a service and a consumer in la-gram."
next: impact-analysis
action: "Draw the connection in la-gram"
deeper:
  text: "Each arrow you drew is a statement in the model, such as *the Pricing Service serves the Dynamic Packaging Engine*. A program can follow such statements from one application to the next, however many there are."
  links: [quote, archimate4-serving, archimate4-cooperation, relationships, reification]
---

The Dynamic Packaging Engine combines flights and hotel rooms into a holiday. It needs three answers before it can offer a price. Are there seats? Is there a room? What will the trip cost?

## What should the diagram show?

Each row is a dependency. The provider implements a service and the packaging application uses it.

| Provider | Service | Consumer |
|---|---|---|
| Flight Inventory Connector | Flight Availability Service | Dynamic Packaging Engine |
| Inventory Hub | Availability Service | Dynamic Packaging Engine |
| Pricing Engine | Pricing Service | Dynamic Packaging Engine |

<figure class="concept">
<div class="chain"><span>Pricing Engine</span><em>provides</em><span>Pricing Service</span><em>serves</em><span>Dynamic Packaging Engine</span></div>
<figcaption>Your task is to add the two relationships in this row.</figcaption>
</figure>

## Try it in Linked.Archi

Use **la-gram**, the Linked.Archi browser modeller. With [ArchiMate](archimate.md), each connector records a specific relationship. You can follow that relationship later when the service changes.

[Open the starting model in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/holiday-quote-start/holiday-quote-start.ttl)

Use a desktop browser. The view *Who supplies the quote?* opens. The first two rows are complete. The last row has two gaps.

## 1. Connect the provider

In the **Palette** on the right, search for **Realization**. Select the relationship (1), click **Pricing Engine** (2), then **Pricing Service** (3). The dashed line records which application implements the service.

![The Realization tool and clicks from Pricing Engine to Pricing Service.](../assets/dependencies/01-realization.png)

## 2. Connect the consumer

Search for **Serving**. Select it (1), click **Pricing Service** (2), then **Dynamic Packaging Engine** (3). The solid arrow points to the consumer.

![The Serving tool and clicks from Pricing Service to Dynamic Packaging Engine.](../assets/dependencies/02-serving.png)

If a connection points the wrong way, undo it and select the source first. The small model omits team records, so you may see missing-owner warnings.

## 3. Check the finished model

Follow each row from its provider through a service to the packaging application. To keep your version, choose **File → Save**.

![The completed la-gram view with three service providers, three services and one consumer.](../assets/dependencies/03-finished.png)

Compare yours with *Who supplies the quote?* in [the completed model](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/holiday-quote/holiday-quote.ttl).

If the Pricing Service changes, your diagram identifies the packaging application for testing. What about applications outside the diagram? The [impact analysis guide](impact-analysis.md) uses the wider model to find them.

<details class="answer">
<summary>Working offline? Sketch a simpler version on paper.</summary>

[Download four editable boxes](../assets/dependencies/quote-boxes.svg). Draw an arrow from the packaging application to each supplier. Write “needs” on the arrow and name what it needs. In this sketch you are tracing a need from the consumer. In the ArchiMate view above the Serving arrow goes from the service to its consumer.

![A sketch showing what the packaging engine needs from its three suppliers.](../assets/dependencies/quote-sketch.svg)

[Download the completed sketch](../assets/dependencies/quote-sketch.svg)

</details>

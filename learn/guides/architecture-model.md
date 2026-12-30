---
title: "What is an architecture model?"
summary: "An architecture model describes the parts of an organization and how they relate. A diagram shows the parts you choose for one question."
teaser: "See how a diagram, a model and a catalogue give you different answers."
next: archimate
action: "Find the teams you would miss"
example: pricing
question: "Which applications use the Pricing Service, and who owns them?"
audience: "People who read architecture diagrams, or are about to draw their first one. You need no technical knowledge. If you have kept a model for years, go to [the exercise](#try). It finds two teams that a diagram leaves out."
deeper:
  text: "The architecture model uses the terms of ArchiMate and the service catalogue uses those of Backstage. Linked.Archi leaves both as they are. A separate record says that two entries stand for the same application, and the question follows it from one source to the other."
  links: [query, archimate3, backstage, bridging, data-and-knowledge, why-model]
---

Suppose the team that sets prices is changing its service. You have a diagram of the online shop. Can you use it to invite everyone who needs to test the change?

## What a diagram shows

The Web Shop requests a price before displaying an offer. This view of a fictional tour operator’s architecture has everything a colleague needs to explain that one step.

<figure class="concept">
<div class="chain"><span>Web Shop</span><em>uses</em><span>Pricing Service</span></div>
<figcaption>A view for the shop team. Which other applications use the same service?</figcaption>
</figure>

## What a model adds

A model can record a relationship once and use it in several views. Here are three statements from the wider model. Each names an application, a relationship and the service it uses.

| Application | Relationship | Service |
|---|---|---|
| Web Shop | uses | Pricing Service |
| Reservation Platform | uses | Pricing Service |
| Dynamic Packaging Engine | uses | Pricing Service |

The last application combines travel products into a package. It also needs a price. The shop diagram leaves it out because the diagram has a narrower purpose.

## How Linked.Archi connects the records

**[Linked.Archi](what-is-linked-archi.md) is a set of tools for modelling, connecting and publishing architecture information.** In this example, architects record which application uses a service. Delivery teams keep the owner of each application in a service catalogue. Linked.Archi can follow the application from one source to the other because the sample already identifies which records describe the same thing.

<figure class="concept">
<div class="chain"><span>Web Shop<small>Architecture model</small></span><em>same application</em><span>Web Shop<small>Service catalogue</small></span><em>owned by</em><span>Digital Channels Team</span></div>
<figcaption>The catalogue tells you which team to call about the Web Shop.</figcaption>
</figure>

For your own data, agree on identifiers or check the matches with owners. Two systems can have the same display name.

## Try it in Linked.Archi

Linked.Archi was asked who uses the Pricing Service. Compare the Web Shop row with the diagram. Then find the teams you would have missed if you had invited only the shop team.

<!-- results -->

## Check your answer

You would add the Reservations Core Team and the Booking Domain Team. The diagram answered a question about the shop. The linked records answered a question about the release.

Try one more check. Open the [Web Shop catalogue entry](https://linked-archi.github.io/rdf2docs/vio/backstage/vio-catalog/element/component/default/webshop-service/index.html). Find **Owned by**. That entry supplies the team name beside Web Shop. Ask the team to confirm the dependency before scheduling a test.

Try the same exercise on one service you work with. Which applications appear on its diagram? Who could confirm which ones still use it?

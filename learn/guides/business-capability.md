---
title: "What is a business capability?"
summary: "A business capability describes something an organization must be able to do. Setting a selling price is a capability. A pricing application is one way to provide it."
teaser: "Tell an ability apart from an application, a team and a task."
next: capability-map
action: "Trace a capability in Linked.Archi"
example: capability
question: "Which application supports Pricing and Yield, and who owns it?"
deeper:
  text: "ArchiMate, TOGAF and LeanIX each define a capability. Linked.Archi publishes all three definitions and leaves them as they are. A published mapping says that those of ArchiMate and LeanIX are close to each other. With it, one question can reach records that were made with either."
  links: [query, archimate4-capability, togaf-capability, leanix-capability, languages, identification]
---

Suppose a travel company replaces its pricing software. It still needs to set a price for every trip it sells. That ability is a useful starting point for a discussion between business and IT.

## How do I recognise a capability?

Try finishing the sentence “We can…” without naming a department or product. At the fictional VIO Group, one answer is “We can set a selling price for a trip.” Its capability map calls that ability **Pricing and Yield**.

| Term | What it describes | Example |
|---|---|---|
| Capability | What the business can do | Pricing and Yield |
| Activity | A particular piece of work | Calculate a price for two adults |
| Application | Software that helps do the work | Pricing Engine |
| Team | People who look after the application | Revenue Management Team |

## Why map capabilities?

An application list helps you plan a replacement. A capability map helps you ask what the business must still be able to do afterwards. Connecting them gives you a practical test.

<figure class="concept">
<div class="chain"><span>Pricing and Yield<small>Must continue</small></span><em>supported by</em><span>Pricing Engine<small>Could change</small></span></div>
<figcaption>If a new supplier takes over, ask it to demonstrate a correct quote for the same two travellers.</figcaption>
</figure>

## Try it in Linked.Archi

The capability name comes from an architecture model. The team name comes from a service catalogue. Linked.Archi connects them through the application they both describe. This is who could demonstrate the pricing check.

<!-- results -->

The last column names the team responsible for the software. Ask the business owner separately who can approve the pricing rule.

You can follow the first half of that answer yourself.

[Open the holiday quote in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/holiday-quote/holiday-quote.ttl)

1. At the top, choose **Which abilities does the price change touch?** from the list of views.
2. Click **Pricing and Yield**, then choose **Analysis** below the drawing. The Pricing Engine is in the list, although the map does not show it.

## Test the distinction

A second pair of labels reads **Inventory Management** and **Inventory Hub**. Which belongs on a capability map? Which would you expect to find on a software renewal list?

<details class="answer">
<summary>Check your reasoning</summary>

Inventory Management is the ability to manage what is available to sell. Inventory Hub is software. The company would still have to check availability if it replaced the hub.

</details>

For a deeper comparison, read [Business and technical capabilities on Pub](https://pub.linked.archi/posts/business-vs-technical-capabilities/).

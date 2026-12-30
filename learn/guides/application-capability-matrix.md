---
title: "How to map applications to business capabilities"
summary: "An application-to-capability matrix puts applications in rows and business capabilities in columns. A mark shows where the source records an application supporting an ability."
teaser: "Build a matrix and check what a second source adds before retiring software."
next: impact-analysis
action: "Compare two sources in Linked.Archi"
example: support
question: "Which capabilities does each source link to Inventory Hub?"
audience: "Architects and application owners who want to know which abilities of the business depend on an application. You need no technical knowledge. If you have built such a matrix before, go to [the exercise](#try). It shows what a second source adds."
deeper:
  text: "The architecture model is in ArchiMate and the portfolio is in LeanIX. Each has its own name for the link between an application and a capability. The example translates both into one set of terms, so the two columns can stand side by side."
  links: [query, archimate3, leanix, bridging, use-cases, integration]
---

A portfolio lead wants to know whether two inventory applications do the same job. A matrix makes the overlap easy to spot. Linked.Archi lets you check the records behind it.

## 1. Choose a scope and a legend

Consider only what a travel company needs to quote a flight and hotel. Use three [business capabilities](business-capability.md).

| Column | Capability | What to look for |
|---|---|---|
| B | Package Assembly | Combines the flight and hotel |
| C | Pricing and Yield | Sets the selling price |
| D | Inventory Management | Establishes availability |

Choose **Recorded** for a link supported by the source. Use **Unknown** if the extract gives no answer. Work you deliberately exclude is **outside scope**.

## 2. Make a matrix

Draw the three columns on paper or open **Matrix** in the [practice workbook](../assets/vio-workbook.xlsx). Use these four rows.

| Row | Application | Evidence |
|---|---|---|
| 7 · P1 | Dynamic Packaging Engine | Assembles a package |
| 8 · P2 | Pricing Engine | Sets the selling price |
| 9 · P3 | Inventory Hub | Checks hotel availability |
| 10 · P4 | Flight Inventory Connector | Checks flight availability |

For the first row, mark **B7 Recorded**. Although the packaging application requests a price, the record says nothing about it setting one. Mark C7 and D7 **Unknown**. Finish the remaining rows using P2 to P4.

<details class="answer">
<summary>Check all twelve cells</summary>

| Application | Package Assembly | Pricing and Yield | Inventory Management |
|---|---|---|---|
| Dynamic Packaging Engine | **Recorded** | Unknown | Unknown |
| Pricing Engine | Unknown | **Recorded** | Unknown |
| Inventory Hub | Unknown | Unknown | **Recorded** |
| Flight Inventory Connector | Unknown | Unknown | **Recorded** |

There are four recorded links and eight unknowns in this extract. The workbook includes the same result under **Matrix answer**.

</details>

## 3. Interpret the overlap

The portfolio lead asks, “Can we retire Inventory Hub and keep the Flight Inventory Connector?” Explain your answer using D9 and D10. Which test would you ask the [application owner](application-inventory.md) to demonstrate?

<details class="answer">
<summary>Compare your reasoning</summary>

P3 supports the mark in D9 for hotel rooms. P4 supports D10 for flight seats. A shared column tells you where to investigate. The Inventory and Contracting Team would need to demonstrate how both checks would continue.

</details>

## Try it in Linked.Archi

The matrix covers a quote. A retirement affects everything the application supports. Compare the [ArchiMate record](https://linked-archi.github.io/rdf2docs/vio/model/vio-ea/element/id-3a57f504cf8b/index.html) with the [LeanIX portfolio record](https://linked-archi.github.io/rdf2docs/vio/leanix/vio-portfolio/element/6af501dd-97dc-5879-9951-125018dd1e66/index.html). In each, choose **Relationships** and look for the capability names under **Outgoing**.

The sample already identifies these as records for the same application. Linked.Archi uses that match to compare the sources side by side.

<!-- results -->

## 4. Revise the recommendation

The portfolio adds **Product Contracting**. That work was outside the quote. Even if another application can check rooms, ask the contracting team what would replace Inventory Hub in their work before recommending retirement.

For the next portfolio discussion, [inspect the 25 application-to-capability links](../architects/assets/vio-capabilities.csv). Each row records which sources support it.

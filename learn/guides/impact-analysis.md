---
title: "How to perform an impact analysis"
summary: "An impact analysis identifies what a proposed change could affect. Start with the item that will change, follow its dependencies and decide what evidence you need before proceeding."
teaser: "Find the teams behind a service and turn the results into a release decision."
next: architecture-repository
action: "Find the owners in Linked.Archi"
example: pricing
question: "Which applications use the Pricing Service, and who owns them?"
deeper:
  text: "The question behind the contact list starts at the Pricing Service and follows the relationships that lead to its users. It then goes on to the catalogue, where the owners are. The same question works for every other service in the model."
  links: [query, bridging, archimate-guide, human, ea-services]
---

A travel company plans to change its price from a total for the whole party to a rate per adult. Its software team wants to test the package calculation. Is that enough?

## 1. Describe the change in one example

For two adults at the same rate with no extras, the service currently returns **€760 for the party**. The proposed version returns **€380 per adult**. The customer should still pay €760.

A system that mistakes the new rate for the total could display half the correct price. With one adult, both versions would give the same number. That is why this test needs two travellers.

## Try it in Linked.Archi

Start with the [Pricing Service in the architecture model](https://linked-archi.github.io/rdf2docs/vio/model/vio-ea/element/id-1d96b2640902/index.html). Open **Relationships**. Under **Outgoing** you’ll find three applications and two business processes. Which teams should test the applications?

Linked.Archi follows each application to its owner in a separate service catalogue. The result is a contact list.

<!-- results -->

The [small package diagram](application-dependencies.md) shows one consumer, the Dynamic Packaging Engine. The wider model also identifies the **Web Shop** and **Reservation Platform**. These applications display and store the price. Checking the calculation alone leaves both untested.

## 2. Turn the list into tests

Use one quote throughout. Ask the Booking Domain Team to show that the Dynamic Packaging Engine counts each adult once and calculates €760. Write one check for each of the other two teams.

<details class="answer">
<summary>Compare the three checks</summary>

![Test the package calculation, display and saved booking. Each should agree on €760.](../assets/impact/pricing-checks.svg)

- The **Digital Channels Team** should show a total of €760 in the Web Shop. If €380 also appears, the screen should say “per adult”.
- The **Reservations Core Team** should reopen the booking in the Reservation Platform and show the same €760 total.

These are proposed tests for a fictional change. No tests have run.

</details>

## 3. Decide what would delay release

Suppose the first two checks pass and the saved booking has yet to be verified. Would you withdraw the original price format? Record your recommendation and the evidence that would change it.

A useful recommendation could read as follows.

> Keep the party total available until all three checks agree on €760. Ask the Revenue Management Team to check for other callers and demonstrate how to switch back.

The catalogue records known dependencies. It cannot tell you which version each application used in its last transaction. Ask the teams for the service version, quote reference, observed amount, date and witness.

## 4. Prepare the review

Open the [blank review sheet](../architects/pricing-review.html) in a second tab. Write the decision, the release lead and the review date first. Then add the sources, the affected applications, your tests and the release condition.

Choose **Show the pricing example** to compare your answer. Switch it off to return to your draft. Choose **Save text** before closing the tab.

[Compare with the one-page review · PDF](../assets/impact/pricing-review.pdf)

[Download the editable answer](../assets/impact/pricing-review.txt)

To see what to establish before changing a service, read [What will break if we change this API?](../architects/api-change.html).

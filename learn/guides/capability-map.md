---
title: "How to create a business capability map"
summary: "A capability map groups the things a business must be able to do. Each box names an ability. The map can stay useful even when the people or systems change."
teaser: "Choose three capabilities, draw a map and check it against a published model."
next: application-capability-matrix
action: "Explore the Linked.Archi map"
deeper:
  text: "ArchiMate’s *Capability Map* viewpoint admits capabilities, resources and outcomes. Applications are not on the list, so they stay off the map. The model still records which application supports which ability, and a program can follow that connection."
  links: [archimate4-capability-map, togaf-capability-map, names, technical-capabilities]
---

Two travellers have chosen a flight and a hotel. They want to know whether the trip is available and what they would pay. Imagine you have to explain what the tour operator must be able to do without using a single application name.

Start with a small map for a holiday quote. You’ll then use Linked.Archi to follow one [business capability](business-capability.md) from the map to the application that supports it.

[Download the blank canvas and worked map · PDF](../assets/capability-map.pdf)

## 1. Find the abilities in a customer request

Write the customer’s question in the centre of a sheet. Underline the parts that depend on the business knowing or doing something.

> “Can we both fly on Saturday, stay in the same room and see one price for the trip?”

Start with seats. Someone must be able to check whether there are two seats left. The hotel question calls for a similar ability. We can group both under **Inventory Management**. The different things being counted, seats and rooms, do not automatically require separate capabilities.

## 2. Choose three cards

Pick the three labels that describe enduring business abilities. The other cards name a tool, a team and a single action. Use the same test for every card. Could the business still need this ability with a new system, a new team or a different sequence of work?

<form class="sorter" id="capability-sort">
<fieldset>
<legend>Which three belong on this map?</legend>
<label><input type="checkbox" value="engine">Pricing Engine</label>
<label><input type="checkbox" value="stock">Inventory Management</label>
<label><input type="checkbox" value="quote">Calculate this customer’s quote</label>
<label><input type="checkbox" value="price">Pricing and Yield</label>
<label><input type="checkbox" value="team">Booking Domain Team</label>
<label><input type="checkbox" value="package">Package Assembly</label>
</fieldset>
<div class="sort-actions"><button type="button" id="check-cards" hidden>Check my choices</button><button type="reset">Start again</button></div>
<output aria-live="polite">Select three cards, then compare them with the worked map below.</output>
</form>

## 3. Give each box a boundary

Use page one of the canvas or draw three equal boxes. Give each a short name and a sentence beginning “We can…”. Write one example of work that fits inside. Leave out the arrows. The boxes describe what the business can do, and a process diagram can show the order later.

<details class="answer">
<summary>Compare with the worked VIO map</summary>
<div class="capabilities">
<div><strong>Inventory Management</strong><p>We can establish what is available to sell.</p><small>Check seats and rooms.</small></div>
<div><strong>Package Assembly</strong><p>We can combine travel products into a viable offer.</p><small>Pair a flight with a hotel.</small></div>
<div><strong>Pricing and Yield</strong><p>We can set a selling price for the offer.</p><small>Price the trip for two.</small></div>
</div>

These are the names used in the sample portfolio. “Setting holiday prices” is also a useful first label. Agree the meaning with the people who do the work before choosing the formal name.

</details>

## Try it in Linked.Archi

1. Open the [capability map published with rdf2docs](https://linked-archi.github.io/rdf2docs/vio/model/vio-ea/view/v-capability-map/index.html). Find **Inventory Management**, **Package Assembly** and **Pricing and Yield**. The wider map also covers work outside this quote.
2. Open the [Inventory Management record](https://linked-archi.github.io/rdf2docs/vio/model/vio-ea/element/id-39abb53b7200/index.html) and select **Relationships**. Which applications appear under **Incoming**?
3. Compare the work behind the two application names. Why would this matter if someone wanted to retire one of them?

<details class="answer">
<summary>Check the application names</summary>

Flight Inventory Connector and Inventory Hub both support Inventory Management. Following the capability takes you from a business discussion to two specific applications to investigate.

</details>

## 4. Check the boundaries

**A new airline supplies flights.** The way you check seats might change. The business still needs to know what is available, so keep the inventory box.

**Travel agents can now request the same quote.** The three abilities still apply. Selling through a new channel may bring other work into scope. If the meeting now covers distribution, draw that wider boundary explicitly and review the extra capabilities separately.

Ask a colleague to place a hotel availability check in one box and explain why. If two boxes seem equally plausible, sharpen the definitions or give each a clearer example.

If your team disagrees about how to group the work, compare [two ways to identify capabilities on Pub](https://pub.linked.archi/posts/capability-identification-approaches/). If the boxes have turned into department names, see [how organizational structure shapes a map](https://pub.linked.archi/posts/capability-maps-conways-law-tour-operator/).

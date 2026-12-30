---
title: "What is an architecture repository?"
summary: "An architecture repository keeps the records of an architecture in one place, so that its diagrams, checks and documents all come from the same facts. It is working when somebody else can use it while you are away."
teaser: "Record once, let the gaps show, generate the documents."
next: application-inventory
action: "Read one story in three views"
company: ferries
audience: "Architects who keep their diagrams in folders and wonder what a repository would add. You need no technical knowledge. If you run a repository already, compare it with [the checks](#part-3), or go to [the definitions, the documentation and the articles](#deeper) at the end."
deeper:
  text: "The records are files of linked data. A team can keep them under version control, as it does with source code. A check is a question that a program asks of these files, and it can ask again after every change."
  links: [ferries, togaf-parts, validation, distributed, practice, capture-wall]
---

The architect who drew the diagram is on holiday. A colleague finds it in a folder, next to three others with similar names. Which one is current? Who could confirm that arrow?

A folder of pictures cannot say. A repository should.

## What does it do?

<figure class="concept">
<div class="chain"><span>Records<small>Written down once</small></span><em>check</em><span>Gaps<small>Reported</small></span><em>follow up</em><span>Better records<small>Corrected by people</small></span><em>generate</em><span>Documents<small>Written by a program</small></span></div>
<figcaption>A sketch of how a working repository is used. The example below follows it for an invented company.</figcaption>
</figure>

## 1. Record each thing once

NordFreight Ferries has 86 records: goals, functions, applications, data, technology, projects. Between them there are 106 connections. Each application, goal and project was entered one time, as the kind of thing [TOGAF calls it](togaf-records.md).

Everything else reads those records. The company has 12 catalogs, 6 matrices and 2 diagrams, and none of them holds a copy.

What makes a record useful when its author is away?

| Write down | So that a reader can |
|---|---|
| A name and what kind of thing it is | find it |
| What it is connected to | see what a change would touch |
| Who looks after it | ask |
| Where the fact comes from and when it was checked | decide whether to rely on it |

## 2. Let the gaps show

A repository can be asked the same questions every week. Which functions does no application support? Which goals has nobody made measurable? On this example twelve such checks found ten things to look at. Here are four of them.

| The check found | It does not prove |
|---|---|
| *Customer care* is a function that no application supports. | That the work is done by hand. The application may not be recorded yet. |
| *Strengthen passenger loyalty* is a goal with no objective. | That nothing is being done for it. |
| *Loyalty member* is data that no application uses. | That the data is not kept. It may be in a spreadsheet. |
| *Customer loyalty* is a job that no product does. | That nobody does it. It may be a plan. |

The right column matters as much as the left. A check finds what is missing from the records. Only people know what is missing in the company.

Now read the last three rows together. A goal without an objective, data without an application, a job without a product. Loyalty is an intention with nothing behind it yet. The checks report three gaps. It takes an architect to see one story.

<details class="answer">
<summary>The other six</summary>

- *Refunds and claims* is a business service with no application service behind it.
- *Buy before build* is a principle that is linked to nothing.
- *Maintenance System (legacy)* has no technology recorded under it.
- *15% less unplanned vessel downtime by end 2027* has no measure.
- The same objective has no work package.
- *Maintenance system replacement* is a work package that serves no objective and no requirement.

Which gaps deserve a check is a choice. These twelve are Linked.Archi’s first draft and are not part of TOGAF.

</details>

## 3. Generate the documents

The Architecture Roadmap of NordFreight was not typed. A program wrote it from the records, and it will write it the same way next month. This is its section on capabilities.

| Capability | Description | Realized by |
|---|---|---|
| Condition-based maintenance | Maintenance follows the measured state of a vessel. | Maintenance system replacement |
| Digital self-service | Passengers serve themselves on their own devices. | Mobile booking app |
| Digital self-service | Passengers serve themselves on their own devices. | Self-service check-in |
| Fuel-efficient sailing | Sailings are planned and run for low fuel use. | Fuel monitoring programme |

The document is as good as the records. Where nothing is recorded, it has an empty section.

## Try it in Linked.Archi

Three views tell one story about the maintenance system. Find it.

[Open the ferry company in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/togaf-ferries/togaf-ferries-model.ttl)

1. At the top, choose **Application/Function Matrix**. Which function depends on the Maintenance System?
2. Choose **Application/Technology Matrix**. What does the system run on?
3. Choose **Benefits Diagram**. Which objective does its replacement serve?

<details class="answer">
<summary>Put the three answers together</summary>

Fleet management depends on it. Nobody has recorded what it runs on. A project will replace it, and nobody has recorded why. Meanwhile the objective to cut vessel downtime has no project.

You would not call that a finding yet. You would call Fleet Operations.

</details>

## Does it have to be TOGAF?

No. Any method that says what to record, which views to make and which documents to write can be set up like this, under its own names. Its views would then read the same records, its gaps would show and its documents would be written from it.

## What does it not do?

- It does not know whether a record is true, or whether something was forgotten.
- It does not stay current by itself. Decide who updates a record when a project ends.
- It does not replace the conversation. It gives you a better first question.

To see a gap followed up step by step, read [Follow the missing arrival feed](../architects/repository-gaps.html). To start a repository of your own, begin with [a list of applications](application-inventory.md).

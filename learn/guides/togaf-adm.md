---
title: "What is the TOGAF ADM?"
summary: "The Architecture Development Method (ADM) is the part of the TOGAF Standard that guides the development and management of an enterprise architecture. It says which question to take up next."
teaser: "Follow one goal of a ferry company through the phases."
next: togaf-records
action: "Find the gaps in la-gram"
company: ferries
deeper:
  text: "Linked.Archi publishes a record for each of TOGAF’s catalogs, matrices and diagrams. It says which phase the artifact belongs to and which kinds of record it shows. A program can compare that with a model and find out which artifacts the model can fill."
  links: [ferries, togaf-artifacts, togaf-parts, togaf-guide, frameworks, why-model]
---

NordFreight Ferries wants 70% of its bookings to be made online by the end of 2027. Today booking agents still make many of them. What has to be decided between that sentence and an app on a passenger’s phone?

The company is invented. The questions are the usual ones, and the ADM puts them in an order.

## The cycle

![The TOGAF Architecture Development Cycle. The Preliminary Phase leads into a circle of eight phases, A to H, and H leads back to A. Requirements Management is in the middle, connected to every phase.](../assets/togaf/architecture-development-cycle.svg "Solid arrows lead from one phase to the next. Dashed arrows are requirements, which go both ways. The colours are those of TOGAF’s content metamodel.")

The Preliminary Phase comes first and prepares the ground. Phases A to H follow, and Phase H leads back to Phase A. Requirements Management runs the whole time.

## What does each phase ask?

The last column shows what NordFreight has to show for it.

| Phase | The question at NordFreight | What is there afterwards |
|---|---|---|
| Preliminary | How do we decide about architecture here? | [Principles Catalog](https://meta.linked.archi/togaf/viewpoints#PrinciplesCatalog): *One booking record*, *Cloud first*, *Buy before build* |
| A · Architecture Vision | What should be different, and why? | [Architecture Vision](https://meta.linked.archi/togaf/deliverable-templates#ArchitectureVisionDocument): *Grow digital sales* |
| B · Business Architecture | Which work changes? | [Driver/Goal/Objective Catalog](https://meta.linked.archi/togaf/viewpoints#DriverGoalObjectiveCatalog): *70% of bookings online by end 2027* |
| C · Information Systems Architectures | Which applications and data are involved? | [Application/Function Matrix](https://meta.linked.archi/togaf/viewpoints#ApplicationFunctionMatrix): Passenger sales depends on the booking engine and the check-in app |
| D · Technology Architecture | What do they run on? | [Application/Technology Matrix](https://meta.linked.archi/togaf/viewpoints#ApplicationTechnologyMatrix): a managed container platform and a managed database |
| E · Opportunities and Solutions | What could we do about it? | [Benefits Diagram](https://meta.linked.archi/togaf/viewpoints#BenefitsDiagram): *Mobile booking app*, *Self-service check-in* |
| F · Migration Planning | What comes first? | [Architecture Roadmap](https://meta.linked.archi/togaf/deliverable-templates#ArchitectureRoadmap): the app, because the check-in depends on it |
| G · Implementation Governance | Is this what we agreed to build? | [Implementation Governance Model](https://meta.linked.archi/togaf/deliverable-templates#ImplementationGovernanceModel) |
| H · Architecture Change Management | What has changed around us? | A reason to start again, such as new *Maritime emission rules* |
| Requirements Management | What do people still need from this? | [Requirements Catalog](https://meta.linked.archi/togaf/viewpoints#RequirementsCatalog): *Book and change 24/7 on mobile* |

The names in the last column are TOGAF’s own names for lists, matrices, diagrams and documents. [Catalogs, matrices and diagrams](togaf-artifacts.md) explains them.

## Do I have to go through all of it?

No. The standard expects you to adapt the method to your organization. A small change may need an afternoon for Phases A to D together.

You will also go back. NordFreight has a project to replace its maintenance system. In Phase E somebody asks which goal the project serves, and nobody has written one down. That is a question for the business, so the work returns to Phase B before it goes on to Phase F.

## Try it in Linked.Archi

The Benefits Diagram belongs to Phase E. It sets what the company wants against what it is doing.

[Open the ferry company in la-gram](https://app.linked.archi/la-gram/?model=https://meta.linked.archi/examples/togaf-ferries/togaf-ferries-model.ttl)

1. At the top, choose **Benefits Diagram** from the list of views.
2. Goals are in the first row, objectives in the second, work packages in the third. Follow one line from the bottom to the top.
3. Find a goal without a line, a work package without a line, and an objective with nothing below it.

![Benefits Diagram with four goals, four objectives and four work packages. Strengthen passenger loyalty and Maintenance system replacement have no lines. The objective on vessel downtime leads to no work package.](../assets/togaf/benefits-diagram.svg "Drawn by la-gram from the example. A box without a line is a question, and it takes a minute to see.")

<details class="answer">
<summary>What would you ask before Phase F?</summary>

- **Strengthen passenger loyalty** has no objective. How would the company know that it succeeded?
- **15% less unplanned vessel downtime** has no work package. Who is working on it?
- **Maintenance system replacement** serves no objective. Why are we doing it?

The last two may answer each other. A new maintenance system could be the work that cuts the downtime. If so, somebody should record the connection. If not, one of them has a problem.

</details>

## What does the ADM leave to you?

It does not say which tool to use, how much to write or who decides. It does not tell you how to draw either. Many architects use [ArchiMate](archimate.md) for that.

To see one change worked through from the first question to the release, read [how to perform an impact analysis](impact-analysis.md). The method itself is published by The Open Group. Start from its [TOGAF page](https://www.opengroup.org/togaf).

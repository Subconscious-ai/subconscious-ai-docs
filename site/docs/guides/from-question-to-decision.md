---
id: from-question-to-decision
title: From question to decision
description: Design, run, and interpret one conjoint experiment in Holodeck or through the API.
---
# From question to decision

Use each experiment to reach a decision with clear limits. A dashboard alone does not supply that decision. This guide shows the current Holodeck path from a business question to a bounded recommendation. The example is a premium smartphone choice.

Check the [study compatibility matrix](/guides/study-compatibility) for pricing, product, shelf, volume, message, segmentation, and competitive questions.

The Antler hackathon followed this same path. The steps below use current product and API contracts. They replace the older requests and fixed waits in that walkthrough.

## Start with the decision

Set the decision before you open Holodeck. Write down these five things:

| Question | Smartphone example |
| --- | --- |
| What decision will change? | Which features and price range enter the next product brief? |
| Who owns it? | The product lead |
| Who is making the choice? | US premium smartphone buyers |
| What alternatives are in scope? | The proposed product and current flagship competitors |
| What evidence would change the decision? | A predeclared effect direction and threshold that holds across estimators and relevant segments |

Then write one choice question:

> For a premium smartphone purchase, how do buyers trade off price, camera,
> processor, battery, display, and weight?

A broad question such as “What do people want in a phone?” gives less direction. Name the decision, the person choosing, and the trade-offs the experiment can change.

## Build the experiment in Holodeck

The five builder steps turn your choice question into a test. Open **[Holodeck](https://app.subconscious.ai/ideation)** and complete the steps in the experiment builder.

### 1. Why: What do you want to learn?

Enter your choice question, then use **Check suitability** before continuing.

Your question controls the attributes Holodeck generates, the respondent instruction, and the outcome. Stop and rewrite any question that lacks a choice.

### 2. When/where: Time and location

Choose the country and year. Add states where they apply. These choices set the context for respondents. They also set which demographic data the population builder can use.

Pick the market because its people face your decision. Size alone is a poor reason to pick a location.

### 3. Who: Who are you studying?

Use **Define characteristics** to set demographic boundaries. Choose **US Based Population Group** for a named group you can reuse. Use **Upload Population** for an approved first-party audience.

Keep only traits that could reasonably change the choice. Validate a targeted population before launch. Confirm that Holodeck can generate the requested simulated record count. Also confirm that the population fits the decision.

### 4. What: Features to test

Review each generated attribute and every level.

- Give each attribute one clear trade-off.
- Keep levels realistic, with no overlap inside an attribute.
- Set price units and a range that the decision owner can act on.
- Add an opt-out if buyers can realistically choose none.
- Drop any attribute whose result could not change the decision.

For the smartphone example, “processor performance” and “thermal management” may need separate operational definitions. Clear effects become hard to read if the labels overlap.

### 5. Settings: Experiment configuration

Keep the default settings unless your research question calls for a change. Before you select **Run experiment**, review the respondent count, tasks per respondent, privacy, model, and any advanced settings.

Even the smallest run uses time and money. Record the decision rule and analysis plan before launch. Set them before results can shape those choices.

## Run and verify

A successful run must show the expected results and artifacts. After launch, Holodeck opens **Experiment Results**. A successful result should show respondents, tasks per respondent, sample size, variance explained, and an **Analytics Studio** link.

A terminal label alone does not prove success. For API runs, check that all expected artifacts exist. See [Poll a run](/guides/poll-a-run).

## Read the result in decision order

Read the evidence in a fixed order before you choose an action. Open **Analytics Studio** and use this order:

1. **Experiment Summary.** Check that the question, population, location, year,
   sample, and choice task match your plan. The current production view puts
   these details at the top of **Attribute Importance**.
2. **Attribute Importance.** Find which attributes moved modeled choice most in
   this design, then read feature-level effects and willingness to pay. Read each
   effect against the declared baseline. Use willingness to pay only when the
   price coefficient has the expected direction. Feature and price coefficients
   must also share a valid scale.
3. **Market Simulation.** Compare only feasible products that can be built and
   sold. Leave out product bundles that cannot be built or sold.
4. **Diverse Preferences.** Find segments whose choices move against the average.
5. **Segmentation.** When available, check that the proposed action still makes
   sense for each segment tied to the decision.

The largest bar alone does not make the recommendation. Weigh effect size, uncertainty, feasibility, segment variation, and the cost of acting.

## Choose the matching analysis

Match each output to the decision it can support. Use Analytics Studio or the [customer MCP tools](/reference/mcp-tools) to analyze a completed run.

Read preference share as a comparison inside the submitted choice set. Treat price simulations as conditional trade-offs. Use willingness to pay only on a verified monetary scale.

These outputs can guide future decisions. A market-demand forecast also needs external calibration and the relevant market inputs. Follow the [forecast requirements](/guides/study-compatibility#turn-a-scenario-into-a-prospective-forecast). Check respondent variation before you rely on an average.

## The same path through the API

The API follows the same path from setup to decision.

| Holodeck step | API contract |
| --- | --- |
| Why | Set `why_prompt` on [Create an experiment](/api-reference/create-experiments) |
| When/where | Set `country`, `year`, and applicable location fields |
| Who | Choose demographic constraints in the [population guide](/guides/design-a-population) |
| Review | Check the complete design in Holodeck or an MCP draft before launch |
| What | Supply reviewed attributes and levels on the experiment request, or let the engine generate them |
| Run | Create the experiment and [poll the run](/guides/poll-a-run) |
| Decide | Retrieve the run; inspect its evidence in Analytics Studio or through MCP |

See [Run an experiment in Python](/guides/python-workflow) for a complete client you can run.

## Make the decision

Use the output as decision evidence only after it passes validity checks. Before you use the output, run the canonical [research validity checklist](/concepts/methodology#research-validity-checklist).

If a check fails, revise the design and run it again. Never hide weak evidence with more confident prose.

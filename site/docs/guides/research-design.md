---
id: research-design
title: Design your first study
description: Turn a behavioral research question into a choice experiment with a stated population, comparison, interpretation, and validation plan.
---
# Design your first study

Use a controlled choice experiment for your next decision. It can guide price, product, message, segment, or competitor choices. Open the [eight-decision study matrix](/guides/study-compatibility).

It maps each business question to a method. It also lists the required inputs and run path. This guide builds that test step by step.

Pick a comparison you can explain. A conjoint experiment changes attributes across options. It logs the option each respondent picks.

Subconscious.ai uses simulated respondents. Each observation is a model response. No response comes from a person.

Use this workflow to explore a hypothesis. It also prepares your study for more validation. [From question to decision](/guides/from-question-to-decision) gives each browser step. Use [Run an experiment in Python](/guides/python-workflow) to get a client you can run.

## Write the study brief {#write-the-study-brief}

Fill in the brief before design generation. Save it with the request and result artifacts. Another researcher can then check your aim.

| Decision          | Record                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| Question          | One choice a respondent can make in a specified context                                         |
| Target population | Who the finding is intended to describe, and why the available synthetic population is relevant |
| Comparison        | Attributes, levels, baseline, and any excluded combinations                                     |
| Outcome           | The choice or response the task actually records                                                |
| Analysis          | The contrast, estimator, segments, and sensitivity checks you will use                          |
| Decision rule     | What result would change the next research or business decision                                 |
| Validation        | What human evidence would support, contradict, or limit the interpretation                      |

A demographic filter controls which synthetic records get selected. That filter alone cannot prove that responses represent your target population. Read [Design a population](/guides/design-a-population) before launch.

## Three example designs

These cases show how to frame a choice task. None is a finished study or validated instrument. None gives a measured finding.

These levels are examples. Pick values you can justify for your setting.

### Economics

**Question:** What makes a job worth taking?

Define the job seeker population. Ask them to choose between job offers. Keep role and location context fixed.

Change annual salary, work arrangement, and commute. State the currency and working hours. Say whether “neither offer” is a realistic response.

| Attribute           | Illustrative levels                     |
| ------------------- | --------------------------------------- |
| Annual salary       | \$60,000; \$70,000; \$80,000               |
| Working arrangement | Five days in office; three days at home |
| Commute each way    | 20 minutes; 45 minutes                  |

**Interpretation:** The modeled preferences only apply to these offers and levels. To turn a feature effect into a money value, check four things. Check the price or salary coefficient and its units. Check its direction and estimator too.

An unstable denominator can distort the ratio. This design does not measure real job acceptance. It does not measure equilibrium wages.

**Human validation:** Find a well-matched job-choice study. You can also collect responses to the same task. Match the analysis, outcome, design, and population first. Then compare the estimates.

### Sociology

**Question:** Which housing proposal earns support?

Describe one concrete housing proposal. Define the population whose views matter. Vary the share of affordable homes.

Also vary building height and public transport walking distance. Define “affordable” for this setting. Different meanings across respondents create different treatments.

| Attribute        | Illustrative levels                   |
| ---------------- | ------------------------------------- |
| Affordable homes | 20%; 40% of homes                     |
| Building height  | Four floors; eight floors             |
| Public transport | Five-minute walk; fifteen-minute walk |

**Interpretation:** Compare support across the proposal features you test. This does not establish community consent. It does not estimate turnout or predict a vote.

Name the affected groups left out of the design. Check relevant segments with care. Do not treat exploratory differences as predeclared findings.

**Human validation:** Use a matched community survey or study. It must document its sampling. Use the same proposal wording.

Report any disagreement between estimates. It shows where the simulation has limits.

### Psychology

**Question:** What encourages someone to seek support?

Study a hypothetical service choice. Vary cost, appointment delay, and session format. Keep the wording neutral. Define the situation with care.

Do not imply that a model response reveals a diagnosis. This also applies to a person's internal state. It also applies to future clinical outcomes.

| Attribute         | Illustrative levels               |
| ----------------- | --------------------------------- |
| First appointment | Within one week; within one month |
| Session format    | Video call; in person             |
| Cost per session  | \$15; \$40                          |

**Interpretation:** The outcome is a service profile preference from the model. It is not treatment effectiveness. It does not measure help-seeking behavior in real people. It does not validate a psychological construct.

**Human validation:** Pick an appropriate human study. Review its measurement, consent, and population needs. Use your institution's review process. A synthetic choice task cannot validate a clinical instrument.

## Review the generated design

Check the real task before you accept it. Generation only helps you draft:

- Each attribute changes one clear feature.
- Each level has clear units and a plausible range.
- Each alternative is clear and feasible in the stated setting.
- Response options fit the question.
- Add an opt-out when appropriate.
- Your comparison justifies the attribute and task counts.
- Respondent instructions never tell the model to give your desired result.

When you supply levels, check the settings. Some settings can add levels or response options. Read the exact [experiment request schema](/api-reference/create-experiments). Browser and API defaults can differ.

## Launch with a record you can audit

Keep an audit record for each run. Choose [the browser workflow](/guides/from-question-to-decision), [REST](/guides/python-workflow), or [MCP](/guides/mcp-server). Check the population, design, and model before launch. Check tasks per respondent and respondent count.

Review privacy and cost. Store the submitted request and resolved design together. Add run identity and source/version information. Keep all result artifacts in that record.

Use [reproducible run settings](/guides/reproducible-runs) with a clear purpose. A fixed seed is one control. It does not freeze external model behavior. It does not establish scientific validity.

Poll the original run with [the run lifecycle guide](/guides/poll-a-run). A status read can be inconclusive. Keep polling the original run. Do not start a new run that may incur a charge.

## Report the result with its scope

State what the result means and where it applies. Name the question and show how you built the population. List the design and the steps used to study the data. Give the effect and its scale, then state the uncertainty.

Add checks that show if the result holds when your choices change. Compare the result with human studies when they fit the question. Keep tests you planned before the run apart from tests you try later.

A forecast of sales or adoption needs more proof. So does any other forecast of real-world results. Validate the link from modeled preference to the target outcome.

Add the market facts that matter and state their uncertainty. See [prospective forecasts](/guides/study-compatibility#turn-a-scenario-into-a-prospective-forecast).

Use this text as a start:

> This synthetic choice experiment used the stated population setup, attributes, levels, and model settings. It gives [contrast] on [scale]. The result can guide [bounded decision]. Its use outside this design rests on [validation and assumptions].

Check each item in the [research validity checklist](/concepts/methodology#research-validity-checklist) before you share the result. Then check what the [human-baseline comparisons](https://fidelity.subconscious.ai/) cover.

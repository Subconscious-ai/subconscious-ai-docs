---
id: prospective-analytics
title: Causal and prospective analytics
description: "Model an intervention before acting: how controlled experiments, fitted choice models, uncertainty and human validation support eight business decision families."
---
# Causal and prospective analytics

**Test an action before your business commits.** Subconscious runs controlled tests with simulated buyers. One workflow covers study design and effect estimates. It also covers buyer groups and scenario tests.

Use the results before you spend or build. They can guide price, product, message, and segment choices. They can also guide moves against rivals.

Start with a decision you can test. Name the input you will change. Name the outcome you will measure. State what proof would overturn the advice.

The [eight-decision study matrix](/guides/study-compatibility) maps each business question. It gives the method, inputs, and run contract.

## Three questions, different evidence

Pick the design that fits your question. Each design gives different proof.

| Question | Evidence it needs | What it supports |
| --- | --- | --- |
| **What happened, and to whom?** | Observed transactions, survey responses, or historical records. | Description and associations; a causal interpretation needs an identification strategy. |
| **What changes when we intervene?** | A controlled comparison, such as randomized attribute levels or a randomized A/B test. | An estimated causal contrast within the experiment's design and population. |
| **What should we do next?** | Intervention estimates combined with a decision model, feasible scenarios, external calibration where needed, and an objective. | A prospective recommendation with explicit assumptions and a way to test it. |

A/B tests are experiments. They can look ahead. They compare complete offers.

A controlled multi-attribute test can ask more. It shows which features change choice. It shows the size of each change. It shows who changes.

It also shows which feasible mix to test next. Feature interactions need the right design and model. The design and model must identify them. They do not come from a main-effect fit alone.

See [Hainmueller, Hopkins and Yamamoto (2014)](https://doi.org/10.1093/pan/mpt024) for the identification logic.

## The Subconscious workflow

Our workflow links your decision to a controlled test. You can inspect each estimate and reuse the model.

1. **Define the intervention.** Name the action and target group. List the options, outcome, and decision rule. Do this before you collect responses.
2. **Run a controlled design.** Change the target attributes across simulated respondents. Keep the tasks and settings used. Then your team can inspect and repeat each comparison.
3. **Estimate effects and heterogeneity.** Check each effect estimate and each estimator's assumptions. Review uncertainty and differences across respondents or segments. Keep the respondent utility distribution apart from the population effect interval.
4. **Compare future actions.** Use the fitted choice model. Score each feasible setup and rival scenario. Add costs and calibrated market inputs when financial or volume outputs are needed.
5. **Validate and update.** Match human evidence to the task and group. Compare it with the test result. Record each gap and use it to revise the next study.

This gives you a defined population and a controlled intervention. Each estimate can be inspected. The decision model can be reused. Simulated runs make repeat studies practical.

Repeat them across designs and populations. Each result needs sound design and validation. That is what makes it reliable. More simulated responses alone cannot prove a closer human match.

Read about [our research method](/concepts/methodology) and [reproducible runs](/guides/reproducible-runs). Also see [the supported analysis contract](/guides/study-compatibility#read-the-analysis-contract).

## What “causal” means here

Here, “causal” applies first to the simulated test.

Randomization shows the effect of a feature change. It shows that effect on responses in the simulated experiment. This holds under the design's assumptions. Human use needs more proof.

The simulated group must match the human response. That match must hold for the same intervention. A believable persona cannot prove this transfer. An accurate average survey response cannot prove it either.

You can test the method with completed human studies. This replication can concern a past event. You can run that validation after the event. A prospective recommendation has a different rule.

State the intervention and prediction first. Do this before anyone sees the new outcome. Keep the replication record apart from the prospective record.

## Evidence attached to the decision

Case studies and public replications support this approach.

The [Mintel case study](https://subconscious.ai/new/case-studies/mintel) used two human research waves. Each wave had 1,000 respondents. The model used demographics only. It had no human choice data as input.

Its modeled attribute distributions reached 0.79 to 0.88. This was the Jensen-Shannon similarity score. The case file records this demographics-only distribution match. It also records pricing-curve behavior at higher tested prices.

The Mintel case record gives those pricing details.

In the [Finta case study](https://subconscious.ai/new/case-studies/finta), pricing work came first. The CEO then reported a price change.

Annual list pricing moved from \$348 to \$950. A \$99 monthly tier was added. Discounted annual sales at \$348 continued.

The [River City FCU case study](https://subconscious.ai/new/case-studies/river-city-fcu) tested slogans with simulated members. There were 140 synthetic members. The test ranked the candidate copy.

Live Meta campaign delivery came next. Result Rate moved from 0.52 to 0.74. The prior campaign had the 0.52 rate.

The [Causal Fidelity working paper](https://fidelity.subconscious.ai/papers/causal-fidelity/causal_fidelity_paper.pdf) dates from July 2026. It has not been peer reviewed. It reports a 0.73 mean Spearman rank correlation. This covers estimated choice parameters.

The result covers 43 studies. Each passed the order-invariance design filters. The paper also reports 0.55 across roughly 300 replications.

The [Causal Fidelity Registry](https://fidelity.subconscious.ai/) publishes each study comparison openly.

For each new decision, we report the randomized intervention. We also report the outcome scale and population frame. You get the estimator uncertainty interval too. Relevant benchmark evidence comes with the result.

This helps executives act on causal parameter estimates. They need not rely on stated-opinion guesses.

## The Subconscious standard for causal decisions

One workflow joins experimental design, buyer groups, and causal estimates. Buyer groups use set demographics. You can reproduce each run. Outputs are ready for scenario modeling in [models.subconscious.ai](https://models.subconscious.ai).

- Each discrete choice experiment is randomized and orthogonal. It isolates causal attribute effects. It has clear outside options. Profile order is randomized.
- Every conjoint experiment uses three independent estimators. They are OLS, conditional logit, and Hierarchical Bayes mixed logit. They measure heterogeneity and estimator agreement. They use confidence intervals.
- Published replication evidence is open in the [Causal Fidelity Registry](https://fidelity.subconscious.ai/). For study design, see the [business decision matrix](/guides/study-compatibility) and [research guides](/guides/research-design). For programmatic access, use the [REST reference](/api-reference/superego) and [MCP tools](/reference/mcp-tools).

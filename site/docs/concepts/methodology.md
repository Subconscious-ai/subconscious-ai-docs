---
id: methodology
title: Methodology
description: "How Subconscious.ai designs conjoint experiments and estimates effects: orthogonal designs, AMCEs, and the three estimators applied to every run."
---
# Methodology

Subconscious.ai tests choice with simulated respondents. Each test is a discrete choice experiment. This is also called a conjoint study.

It uses simulated respondents instead of recruited humans. The statistical methods match those used for human conjoint data.

The [study matrix](/guides/study-compatibility) links choice models to eight business decisions. It also maps other study work to those decisions. For tests before a launch or price change, see [Causal and prospective analytics](/concepts/prospective-analytics).

## Experimental design

The design makes balanced choice tasks from features and values.

An experiment lists **attributes**. These are the features under study. It also lists their **levels**. These are the values each feature can take.

The platform builds a **design matrix** from them. Each row is one choice task. Each task shows one respondent several complete profiles.

Two rules shape the design:

- **Orthogonal**: Attribute levels change independently. The platform can estimate each effect by itself. This keeps it separate from nearby effects.
- **Blocked**: The platform splits all tasks across respondents. No respondent answers every task. The full design stays balanced.

The platform shuffles levels for each respondent. It also randomizes profiles for each respondent. Seeded randomness lets you reproduce a run.

## What gets estimated

The **AMCE** is the main estimate. It shows how one attribute changes choice. AMCE means average marginal component effect.

It compares a baseline level with another level. Then it measures the change in a profile's chance of choice. The AMCE averages this change. The average uses the design's distribution of the other attributes.

The randomized design has identification assumptions. When they hold, the AMCE is causal within the experiment. See [Hainmueller, Hopkins and Yamamoto (2014)](https://doi.org/10.1093/pan/mpt024) for the estimand and assumptions.

Other estimates include:

- **Importance**: How much an attribute changes choice. This is relative to the other attributes.
- **Willingness to pay**: An effect stated in price attribute units. This applies when the design includes a price attribute.
- **Market share simulation**: Predicted shares for a set of competing profiles.

## Estimators

Every successful conjoint survey runs three estimators. Their agreement helps you check the result.

1. **OLS**: A linear probability model. It is fast. It gives a useful sanity check.
2. **Conditional (multinomial) logit**: The standard discrete choice model. It estimates utilities across the choice set.
3. **Hierarchical Bayes mixed logit**: MCMC estimates this model. Preferences can vary across respondents. It avoids one shared taste vector for everyone. This supports segment-level and mindset analysis.

![Statistician asking a t-distribution why it cannot just be normal](/img/memes/t-distribution.png)

We report all three on purpose. Agreement is evidence against an artifact from one model's assumptions. Disagreement tells you to look closer before acting.

## Validation

We validate the platform against published human conjoint studies. We repeat those studies. Then we compare effect estimates with the original results.

This tests whether simulated respondents behave like the humans they represent. See [Human baselines](/concepts/human-baselines).

## Reading a result honestly

Check averages, intervals, baselines, and scope before you act.

- An AMCE is an average. A large average can hide a segment moving the other way. Check the mixed logit output before you assume uniformity.

![Point estimate as Barbie, confidence interval as Oppenheimer](/img/memes/point-estimate-vs-confidence-interval.png)

A point estimate alone is decoration. The interval is the finding.

- Each effect is relative to a baseline level. A new baseline changes the numbers. The underlying preference stays the same.
- The experiment measures choice among the profiles you specified. It says nothing about options outside the design.

## Research validity checklist {#research-validity-checklist}

Run four checks before a result guides a product or market decision.

**Decision validity**

- Each study states its decision and its chooser. It also states the alternatives and the outcome.
- Set the planned action and success threshold first. Do this before seeing the result.

**Design validity**

- Each attribute is distinct and supports an action.
- Levels must be plausible. Within an attribute, they must be mutually exclusive. They must cover the range the decision owner can use.
- The baseline and opt-out must reflect a real choice.

**Estimation validity**

- Check that the run made every expected artifact.
- The report lists the approved design and population. Both were approved before launch.
- Read effects with uncertainty and against their baselines.
- Check that OLS, conditional logit, and hierarchical Bayes estimates broadly agree. Investigate any disagreement.
- Check segment-level effects first. Then decide if an average supports a universal claim.

**External validity**

- The population faces the decision at the stated time and place.
- Describe the output as simulated choice. Do not call it observed sales, prevalence, or recruitment yield.
- Market simulations must contain feasible products. They support comparisons only among the submitted alternatives.

See [From question to decision](/guides/from-question-to-decision) for the workflow that applies this checklist.

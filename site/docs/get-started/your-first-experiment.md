---
id: your-first-experiment
title: Your first experiment
description: What actually happens when you start a Subconscious.ai experiment, and how to tell a good run from a bad one.
---
# Your first experiment

This page helps you judge the answer from your first run. The [Quickstart](/get-started/quickstart) shows how to start that run. Use this guide to check the process, result, and limits.

## What the run does after you POST

The run builds the test, collects simulated answers, and saves the estimated effects.

1. **Design.** We turn your research question into attributes and levels. Attributes are the features being tested. Levels are the values each attribute can take. We then build an orthogonal, blocked design matrix of choice tasks.
2. **Population.** We build the synthetic respondent population from your explicit population selection.
3. **Execution.** The simulated respondents complete these choice tasks.
4. **Estimation.** We fit 3 models: OLS, conditional logit, and a hierarchical Bayes mixed logit. We write the resulting effects to the run.

Run time changes with the design, population, and queue. Save the original run ID. Poll that run to check its state.

## How to judge the result

Use 3 checks before you act on a finding.

**Check the artifacts.** If a run reports `finished` without artifacts, it did not succeed. See [Poll a run](/guides/poll-a-run).

**Check the attributes.** Two attributes with nearly the same meaning split their effects. Both can then look weak. If a level makes no sense, respondents avoid it. That result gives you nothing useful to act on.

**Compare the estimators.** Agreement checks consistency in the modeled data. It does not prove that the effect applies to human behavior. If the estimates disagree, look closer before you act.

## Limits of the result

The result has 3 limits that shape how you can use it.

- It says nothing about options left out of the design.
- It measures relative preference in an experiment. It does not forecast the market or predict sales.
- It does not give one answer that fits everyone. The average effect can hide segments moving in opposite directions.

## Next steps

Use these pages to run the full loop and assess the evidence.

- [Run an experiment](/guides/run-an-experiment): follow each step in the full loop.
- [AMCE and importance](/concepts/methodology): learn what these measures mean.
- [Human baselines](/concepts/human-baselines): see why you can trust simulated respondents.

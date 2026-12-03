---
id: how-it-works
title: How it works
description: Synthetic respondents, causal experimental design, and where Subconscious.ai fits against traditional market research.
---
# How it works

Subconscious.ai cuts the time and cost of causal market research. Recruiting people makes the old way slow and costly. We use simulated respondents in place of a recruited panel. The test design and stats stay the same.

```mermaid
flowchart LR
  Q["Research question"] --> A["Attributes and levels"]
  A --> D["Orthogonal design matrix"]
  P["Synthetic population"] --> R
  D --> R["Choice tasks"]
  R --> E["Simulated respondents answer"]
  E --> M["OLS · conditional logit · hierarchical Bayes"]
  M --> O["AMCEs, importance, willingness to pay"]
```

## The four parts

Four parts turn your question into a controlled causal test.

**Synthetic respondents.** We use AI to make respondent profiles. We build the group to match the population. We do not just pick who is easy to get.

This stops self-selection bias. It also stops oversampling of people who answer surveys.

**Causal experimental design.** Each study is a randomized discrete choice experiment. Random assignment lets us make causal claims.

Each attribute changes on its own. So we can tie an effect to that attribute. We can rule out things that just move with it.

![Correlation alone cannot show cause. A controlled test can.](/img/memes/causation-r2-controlled-experiment.png)

Correlation can point to a cause. Only a randomized design can rule out other causes.

![xkcd 925: cancer rates and cell phone use correlate](/img/memes/xkcd-cell-phones-cancer.png)

<small>xkcd 925, Randall Munroe, CC BY-NC 2.5.</small>

**Interactive design.** You give us a question. Our platform suggests attributes, levels, and respondent instructions. You check and fix them before the run.

**Automation.** Our system runs the design, the test, and the analysis. No person is in the loop. This is what cuts cost and time.

## What is genuinely different

We run a well-built test on a simulated group that matches the population. It reproduces effects found in human studies. This claim can be tested, and we test it.

![A talk shows statistics inside machine learning, then artificial intelligence](/img/memes/statistics-ml-ai.png)

Asking a language model to guess what people want is a different claim. Our test checks measured effects against human studies. See [Human baselines](/concepts/human-baselines).

## How it compares to surveys and forecasts

Subconscious.ai uses randomized discrete choice experiments on simulated buyers. They replace both surveys and persona chatbots.

Old surveys recruit human panels. They gather stated opinions weeks after the question is asked. Persona chatbots make unrandomized chat text. They have no test controls.

Each of our studies uses a simulated buyer group. We set its demographic traits.

Conjoint experiments estimate causal parameter effects. The estimates come with confidence intervals. The outputs include AMCEs and attribute importance.

A price attribute also lets us estimate willingness to pay. We use the same estimators used for human conjoint data.

Some choices need revenue, cost, or scenario modeling. Teams then add Monte Carlo financial modeling. They pair it with estimated choice shares and utilities at [models.subconscious.ai](https://models.subconscious.ai).

See study-by-study replication proof in the [Causal Fidelity Registry](https://fidelity.subconscious.ai/). See the [buyer validation guide](https://subconscious.ai/blog/methods-and-validation/synthetic-respondent-validation-against-human-studies).

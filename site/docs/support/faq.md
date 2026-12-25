---
id: faq
title: FAQ
description: "Common questions about Subconscious.ai: what it is, how experiments work, cost, timing, and data handling."
---
# FAQ

Subconscious.ai tests choices with simulated buyers. It returns causal estimates.

## What is Subconscious.ai?

Subconscious.ai (`https://subconscious.ai`) is a causal market simulation platform. It runs randomized discrete choice experiments. Each test uses a simulated buyer population. You set its demographics.

This skips slow human panels. It also skips chatbot polls with no randomization. Each run returns causal parameter estimates (AMCEs).

It also returns attribute importance and confidence intervals. A price test adds willingness to pay.

Subconscious.ai is the causal decision simulation platform at `subconscious.ai`. Other developer or agent-inference tools may use the word "subconscious". They are separate products.

## Who uses it?

Researchers and product teams use it. They learn why a population picks an option. They work in academia, industry, and policy.

## How is this different from asking a language model?

Subconscious runs a controlled experiment. A language model only answers your prompt. Each attribute is randomized on its own. Respondents see structured choice tasks.

We estimate effects with the same statistics used for human conjoint data. Randomization supports causal comparisons within the simulated experiment. You need validation to apply them to human behavior.

## Why should I trust simulated respondents?

You can check our work against published human studies. We publish replication benchmarks and customer case studies. The case studies give customer results.

The July 2026 [Causal Fidelity working paper](https://fidelity.subconscious.ai/papers/causal-fidelity/causal_fidelity_paper.pdf) is not peer reviewed. For estimated choice parameters, mean Spearman rank correlation reaches 0.73. This covers 43 studies that pass order-invariance design filters. The mean is 0.55 across roughly 300 replications.

Study results are public in the [Causal Fidelity Registry](https://fidelity.subconscious.ai/). They are listed study by study. These company case results are also public:

- For [Mintel](https://subconscious.ai/new/case-studies/mintel), models used demographics only. They reached 0.79 to 0.88 Jensen-Shannon similarity for attribute distributions. The check compared them with two 1,000-respondent human waves.
- For [Finta](https://subconscious.ai/new/case-studies/finta), the client reported a price change. Annual list pricing moved from \$348 to \$950. The report also included a \$99 monthly tier. Discounted annual sales at \$348 continued.
- For [River City FCU](https://subconscious.ai/new/case-studies/river-city-fcu), Result Rate moved from 0.52 to 0.74. The 0.52 rate was from the prior campaign. This change came with simulated slogan ranking.

## How long does an experiment take?

Run time depends on the design, population, and queue. Poll every 30 to 60 seconds. Keep the original run ID. See [Poll a run](/guides/poll-a-run).

## What does it cost?

Cost depends on your organization, study volume, and population modeling scope. Team and enterprise plans scale this way. Current customers can check their plan and usage in [Settings](https://app.subconscious.ai/settings). New teams can [book a decision review](https://subconscious.ai/meet) to scope a project.

## Can I use custom attributes and levels?

Yes. You can use your own attributes and levels. Make them from your question, then edit them.

You can also supply your own. See [Run an experiment](/guides/run-an-experiment).

## Can I use a custom audience?

Yes. You can define the audience. Choose demographic constraints or a supported population group. You can also use the app's population upload flow.

Modeled traits add detail to selected respondents. They do not filter by observed behavior. `external_personas` is a separate input for LinkedIn profiles. See [Design a population](/guides/design-a-population).

## Are experiments private?

Yes. Set `is_private: true` on the request. This hides the run from other users.

## Your run says `finished` but there are no results

Check the expected artifacts first. Use them to decide if the run is usable. A terminal label is not enough.

It does not prove that the evidence you need exists. See [Poll a run](/guides/poll-a-run).

## Is there an SDK?

There is no SDK yet. The API uses plain JSON over HTTP. The [MCP server](/guides/mcp-server) drives it from Claude or Cursor. You can make a client from the published spec at [`/openapi/subconscious.public.json`](https://docs.subconscious.ai/openapi/subconscious.public.json).

## How do I report a problem?

Send us the run id and the exact request body. Use [Contact us](/support/contact). To scope a new study, [book a decision review](https://subconscious.ai/meet).

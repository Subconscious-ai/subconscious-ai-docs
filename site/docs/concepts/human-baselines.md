---
id: human-baselines
title: Human baselines
description: How Subconscious.ai validates simulated respondents against replicated human conjoint studies.
---
# Human baselines

Human baselines show whether simulated respondents match measured human choices. These checks give you evidence for trusting platform results.

## The method

A matched rerun shows how closely simulated and human results agree.

![Peer review in a cramped submersible, "I did my own research" in a roomy one](/img/memes/peer-review-vs-own-research.png)

```mermaid
flowchart LR
  H["Published human study"] --> D["Same attributes, levels, design"]
  D --> S["Re-run on simulated respondents"]
  H --> C{"Compare effect by effect"}
  S --> C
  C --> Y["Direction, magnitude, ranking agree"]
  C --> N["Divergence: a bound on what to trust"]
```

Start with a published human conjoint study. Run the same study on our platform. Keep its attributes, levels, and design unchanged. Compare the estimated effects with the original human results.

Check whether simulated AMCEs and human AMCEs point the same way. Compare their sizes and their ranking of what matters. Matching direction, similar sizes, and the same ranking show that the platform reproduces the study.

Differences also give useful evidence. They show where the simulated results depart from the human results. Use those gaps to set clear limits on where you trust the platform.

## Review the evidence

The saved comparisons show what the platform reproduced and where it differed.

Use the [test method](/concepts/methodology) and [research design guide](/guides/research-design) to plan a matched comparison. Review saved results in the [Replication Record](https://fidelity.subconscious.ai/).

For questions about a specific study, contact [support@subconscious.ai](mailto:support@subconscious.ai). Send the study, population, design, and result you want to evaluate.

A useful record names the original study and matched experimental design. It also names the estimator and lists the reported comparisons. It shows where the simulation departed from human results.

## How to use this

Use the replication record to answer why someone should trust a result.

A person new to the platform will ask, "Why should I believe this?" Show the published human studies and the platform results for each one. Then show how closely the two sets of results agree.

Check this record before you run a study in a new domain. A match in one area gives some evidence for a new area. It does not guarantee a match there.

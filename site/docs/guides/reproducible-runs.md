---
id: reproducible-runs
title: Reproducible runs
description: Make two runs of the same experiment comparable, and know how much noise remains.
---
# Reproducible runs

List each study input and output before you compare two runs. List the design, population, model, and respondent instructions. Also list the analysis and artifact lineage.

A fixed seed controls one random draw. It does not make the full pipeline return the same bytes. An outside model provider may still change its output.

The request schema now sets `llm_temperature` to `0.0` by default. It also sets `resample_population` to `false` and `population_seed` to `100`. Design and latent-variable generation need more controls for a planned test.

| Field                                     | Comparable value       | Default               | What it pins                                                                                                            |
| ----------------------------------------- | ---------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `llm_temperature`                         | `0.0`                  | `0.0`                 | respondent sampling                                                                                                     |
| `resample_population` + `population_seed` | `false` + a fixed seed | `false`, `100`        | which respondents answer                                                                                                |
| `design_seed`                             | any fixed integer      | `null` (fresh design) | the choice tasks and their order                                                                                        |
| `deterministic_stages`                    | `true`                 | `false`               | the pre-survey stages (latent variables, persona bios, mood statements) run at `llm_temperature` instead of a fixed 0.7 |
| `latent_variables_from_run`               | the first run's name   | `null`                | reuses the first run's latent-variable battery and scores, so respondent prompts repeat                                 |

## Apply the settings to a complete request

Add these settings to a full study request before you run it. Start with the request from [Run an experiment](/guides/run-an-experiment).

Check its population, attributes, and levels. Also check privacy and cost. Then add this fragment:

```json
{
  "llm_temperature": 0.0,
  "resample_population": false,
  "population_seed": 100,
  "design_seed": 42,
  "deterministic_stages": true
}
```

Save the returned `wandb_run_name` with the request and artifacts. To run the same study setup later, set `latent_variables_from_run` to that run's real name.

Latent-variable enrichment must be on. Then this step uses the old bundle. It does not make a new one. The population must stay the same.

Check the reused artifact and its respondent map. The same count does not prove the same respondents.

## Keep enrichment and model selection fixed

Keep enrichment and model choice fixed for the full test. The workflow must have enrichment on to reuse a latent-variable bundle. A past run name does not turn it on if the workflow skips enrichment.

Save the enrichment settings and respondent instructions with each run. Check the artifacts before you compare results. Use only request fields shown by the published API. The same rule holds for the connected MCP tool.

The pinned REST schema lists `databricks-claude-sonnet-4` as the `expr_llm_model` default. This default does not prove that each release uses the same routing setup. Set the model yourself if the contract allows it. Do this if your test needs it.

Save the resolved respondent model or panel with each run. Also save the routing setup and provider evidence. A value you leave out is not a fixed control. It can change across releases.

## Measure the variation that remains

Measure how much repeat runs vary in your own study. Keep the model and provider version with each run. Also save all settings and the realized design.

Save the population artifact with each run. Save the latent-variable bundle and analysis code with it too. Compare the same estimand on the same scale. Report how much your repeat runs vary.

Do not use a correlation from another benchmark as a noise threshold for all studies.

A temperature of zero does not make model responses match. A match in repeated synthetic results does not show agreement with human behavior. Use the [research validity checklist](/concepts/methodology#research-validity-checklist) to decide what your test supports.

## What the controls do not replace

Seeds repeat the same random draws when other inputs and code stay fixed. They do not remove random steps in a design or freeze outside services. They do not fix a population mismatch. They do not make different study setups fit for a fair test.

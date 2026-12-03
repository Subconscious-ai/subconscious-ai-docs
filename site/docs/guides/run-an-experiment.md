---
id: run-an-experiment
title: Run an experiment
description: "The full experiment loop through the Subconscious.ai API: question, design, population, execution, results."
---
# Run an experiment

Use an experiment to answer one causal question: which features change a choice, and by how much? This guide takes you through the full run.

## 1. State the question

Start with a clear research question because it shapes the whole run. The research question (`why_prompt`) sets the generated attributes, respondent instructions, and dependent variable.

Name the decision and the population in your question:

> Which factors shape consumer choices for electric vehicles?

An unclear question gives you an unclear design. Time spent here pays off more than time spent on any later step.

## 2. Choose the design

Let the platform build attributes and levels from your question, or supply your own.

Use [Holodeck](https://app.subconscious.ai/ideation) or the [MCP workflow](/guides/mcp-server) to review a draft before launch. For REST, send your reviewed design in `pre_cooked_attributes_and_levels_lookup`:

```json
{
  "pre_cooked_attributes_and_levels_lookup": [
    ["Price", ["$30,000", "$40,000", "$50,000"]],
    ["Range", ["200 miles", "300 miles", "400 miles"]]
  ],
  "null_levels": false
}
```

Add this request fragment to the launch request below. Leave out the lookup if you want the engine to generate attributes and levels. Set `null_levels: false` if the design must include only the levels you submit.

## 3. Select a population

Set explicit demographic limits for your population. See [Design a population](/guides/design-a-population).

## 4. Run it

Record the research contract before launch, then check the design and population:

- Name the decision owner and the action this result could change.
- Define the population that faces the decision.
- State the primary comparison and its baseline.
- List the attributes, levels, and alternatives that stay out of scope on purpose.
- Set the evidence threshold for changing the decision.

Check that each attribute is distinct and each level is plausible. Make sure the population is large enough for the requested run. Fix any design problem now.

Use the [research validity checklist](/concepts/methodology#research-validity-checklist) for checks across the full workflow, before and after the run.

```bash
curl -X POST "$SUBCONSCIOUS_API/api/v1/experiments" \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "why_prompt": "What factors drive consumer choice of electric vehicles?",
    "experiment_type": "conjoint",
    "target_population": {"age": [18, 99]},
    "is_private": true
  }'
```

See the [request schema](/api-reference/create-experiments) for supported options. A run uses resources, so review its design and population before launch. A timeout never gives you permission to start a duplicate run.

## 5. Track it

Save the returned run ID so you can track the run. Then follow [Poll a run](/guides/poll-a-run).

## 6. Read the results

Fetch the run to get its design and estimated effects. Use [Effect measures](/concepts/methodology) to interpret AMCEs, importance, and willingness to pay.

See [From question to decision](/guides/from-question-to-decision) for the full path through Analytics Studio. It starts with a business question and ends with a bounded recommendation.

## Iterate

Keep each loop narrow so every run improves the design. Run a small experiment, then check which attributes moved choice. Replace the dead attributes and run again.

Extra attributes in an existing design add tasks and reduce precision.

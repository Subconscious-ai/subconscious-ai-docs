---
id: design-a-population
title: Design a population
description: Define who is sampled, which characteristics are modeled, and what stays fixed across experiments.
---
# Design a population

Pick the group first. It sets who must make the choice. Each persona is a simulated respondent in that group. Group rules, traits, and answers each have their own role.

## Choose who is sampled

Use one way to pick the group. Set clear rules for who can join.

For US adults, set an age range. You can leave out the state. Then the standard US draw uses twelve states. These states stand for the whole US.

This draw does not promise a weighted chance-based sample for the whole US.

```json
{
  "why_prompt": "How do price and driving range affect electric vehicle choice?",
  "experiment_type": "conjoint",
  "target_population": {"age": [18, 99]},
  "is_private": true
}
```

For a smaller US group, add tighter rules:

```json
{
  "why_prompt": "How do price and driving range affect electric vehicle choice among adults aged 25 to 45?",
  "experiment_type": "conjoint",
  "target_population": {"age": [25, 45]},
  "is_private": true
}
```

Send either full request through [Create an experiment](/api-reference/create-experiments). Check the question, design, and cost before launch. These requests show how to pick a group. They do not prove that these adults buy vehicles.

| Selection option | Meaning and constraint |
| --- | --- |
| `target_population` | US demographic selection. Age and income are inclusive ranges; other supported constraints use allowed-value lists. Supply an explicit constraint for the population you intend to study. |
| `non_us_target_population` | A separate non-US population mode. Coverage and constraint support depend on the population builder; use Holodeck to review the available configuration. |
| `use_population_group` and `population_group` | Select one named segment from the schema's allowed labels. A named segment is a selection rule, not a guarantee of identical individuals across runs. |

Do not mix selection modes that compete. Check the [experiment request schema](/api-reference/create-experiments) for field names and allowed values. Before a paid launch, use [Holodeck](https://app.subconscious.ai/ideation) or the [MCP workflow](/guides/mcp-server). They help with design and review.

## Add modeled traits

Add traits after you pick the group. They give each respondent more context.

`population_traits` adds modeled traits to people already picked. It does **not** use real behavior to filter the group. It does not prove that a respondent has that trait in real life.

Get the catalogue to read what each trait means:

```bash
curl "$SUBCONSCIOUS_API/api/v1/traits" \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN"
```

The experiment dictionary uses trait **names** and modeled values. Catalogue IDs alone will not work. Add this field to either full request above:

```json
{"population_traits": {"Travel frequency": ["Weekly"]}}
```

This gives them modeled travel context. It does not prove that they travel each week. Always use modeled traits with clear, supported rules for the group.

## Keep persona sources distinct

Keep each source apart. Then each run gets the right input.

An uploaded group and `external_personas` are not the same input. When `use_external_personas` is on, `external_personas` holds LinkedIn profile URLs. Do not use that field for other customer data.

Holodeck uses a separate file to store uploaded respondents. Use the upload flow that the app supports. Ask [support@subconscious.ai](mailto:support@subconscious.ai) about a first-party population first. Do this before you add sensitive customer data.

## Make comparisons reproducible

Save the full setup. This lets you repeat each test.

Write down the rules used to pick the group. Add the modeled traits, respondent count, and seeds. Keep these notes with the experiment.

Keep `population_seed` and the configuration the same. Use `resample_population: false` for this. The draw stays the same if the population data and implementation stay the same.

New source data can change the draw. A new implementation can change it too. Set `resample_population: true` when your test plan needs independent draws.

A repeated draw does not prove that answers match human behavior. Keep the group rules with the design and validation evidence. Read [Research design](/guides/research-design) and [Human baselines](/concepts/human-baselines).

## Review before launch

Use this checklist before launch. It keeps the group and test clear.

- List who can join and who cannot. Say why this line matters for the choice.
- Keep rules based on observed group facts apart from modeled behavior assumptions.
- Check the group settings and respondent count. Use Holodeck or the MCP draft.
- Keep the group and design fixed when you want to test one change.
- Ask if you can get the sample. Then ask if the results apply beyond that sample.

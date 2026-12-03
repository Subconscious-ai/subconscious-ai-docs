---
id: study-compatibility
title: Choose a study for your decision
description: Eight business decisions mapped to research methods, required inputs, answer shapes, and the current REST, MCP, and guided study workflows.
---
# Choose a study for your decision

**Pick the study that tests your next step.** Do this before you spend money. We run controlled tests on simulated buyers. Our models cover choice, price, product setup, and rival response.

Start with a step you can take. Then pick the study that shows its effect.

The eight decision types match our [business research list](https://subconscious.ai/). Your workflow can join three things. It can use a test and study a fitted model.

It can also use market facts that you supply. You cannot swap these method names as API settings. Check [run support](#execution-compatibility) before you set up a run.

## Eight decisions, eight answer shapes

**Each decision needs its own type of answer.**

| Business decision | Study method | Answer to deliver |
| --- | --- | --- |
| **What should we charge? Can we take an increase?** | Discrete choice with price | Willingness to pay, a calibrated demand curve, and the price that optimizes the stated revenue or contribution objective. |
| **Which features and claims actually earn their keep?** | MaxDiff / best–worst | Ranked priorities and differences by segment. For effects of feature levels on product choice, use a conjoint design. |
| **What should the product or pack actually be?** | Build-your-own + adaptive choice | A preferred feasible configuration, the trade-offs behind it, and its cost to serve. |
| **Why should a retailer give us the shelf?** | Category shelf simulation | Source of volume: incremental category demand versus switching from existing products. |
| **How many will they buy, and how often?** | Volumetric choice | Unit forecasts over a stated period, with basket size and repeat-purchase assumptions. |
| **Which message or concept wins, and why?** | Concept test + complete ranking | Ranked concepts, the measured response differences, and separately labeled respondent explanations. |
| **Who do we go after first?** | Preference-based segmentation | Segments with different preferences, their estimated size and value, and the action that changes choice in each. |
| **What if a competitor cuts price next quarter?** | Market simulator on the fitted model | Conditional share, revenue, and margin under specified competitive scenarios. |

Use the study brief to agree on these results. A rank alone does not show cause and effect. A fitted choice model has limits too.

Alone, it gives no market size or costs. It also gives no distribution or repeat buys.

## Bring the inputs that make the answer useful

**The right inputs make the study result useful.**

| Decision family | Inputs beyond the common population and study brief |
| --- | --- |
| **Price** | Currency and billing period; realistic tested prices; current offer and competitors; a meaningful outside option; costs and market calibration for revenue or contribution forecasts. |
| **Priorities** | A finite list of distinct features or claims; the best–worst task and exposure plan; the segments to compare. Attribute importance from a conjoint is a different statistic from a MaxDiff score. |
| **Product / pack** | Feasible attribute levels, prohibited combinations, manufacturing or service constraints, and costs. Record which questions adapt and the rule that selects the next task. |
| **Shelf** | Current assortment, proposed additions/removals, availability, an outside option, and a category-demand baseline. Switching within a shelf alone cannot establish category growth. |
| **Volume** | Quantity and frequency measures, period, eligible market size, availability, and evidence for adoption and repeat behavior. A probabilistic choice response is not a quantity measurement. |
| **Message / concept** | Fixed stimuli, evaluation statements or choice tasks, presentation order controls, ranking rule, and the population. A generated reason is explanatory material, not an identified psychological mechanism. |
| **Segments** | Respondent-level preference data; the segmentation method; minimum group sizes; stability checks; external weights and value inputs for market sizing. A sample cluster's proportion is not automatically a market proportion. |
| **Competition** | A fitted model; complete competitor configurations using tested levels; baseline and changed scenarios; costs, market size, and distribution assumptions where financial outputs are required. |

For each type, write down five things. Name the change you will test. Name what you will compare it with. Name the result you will measure.

Set the rule for your choice. Name the proof that would change your mind. Use the [study brief](/guides/research-design#write-the-study-brief) and [population guide](/guides/design-a-population).

## Execution compatibility {#execution-compatibility}

**Pick the entry point that fits your measured task.** Do not pick it from the business name. The published REST and MCP contracts set what your code can send today.

| Path | Supported configuration | How to use it |
| --- | --- | --- |
| **Controlled choice experiment** | `experiment_type: "conjoint"`; `response_type: "discrete"` or `"probabilistic"`; reviewed attributes and levels; explicit population. | Use [Holodeck](/guides/from-question-to-decision), [REST](/guides/python-workflow), or an [MCP draft](/guides/mcp-server). Use this for price, product trade-offs, and experimentally varied messages. |
| **Concept evaluation** | `experiment_type: "concept_testing"`; concept description/stimuli and evaluation statements with labels. | Use the [experiment request schema](/api-reference/create-experiments) or a fully specified MCP launch. MCP draft creation/revision currently covers conjoint. A concept rating task does not itself produce a complete ranking or conjoint posterior. |
| **Analysis of a completed choice experiment** | The run's available respondent-level artifacts, exact mapped attributes/levels, and supported segment labels. | Use Analytics Studio or the [customer analytics tools](/reference/mcp-tools). Inspect metadata first; an aggregate-only concept result cannot satisfy a posterior-analysis request. |
| **Dedicated best–worst, adaptive, shelf, volume, or complete-ranking study** | A study-specific task, response record, estimator, and agreed deliverables. These method names are not public `experiment_type` values. | Send the business brief to [support@subconscious.ai](mailto:support@subconscious.ai) to confirm the configuration and delivery path before launch. Do not substitute a generic conjoint or concept request and label it a different method. |

### Options that change the interpretation

**These settings change what the results mean.**

- **Supplied designs:** `pre_cooked_attributes_and_levels_lookup` locks the attribute levels that you send. Set `null_levels: false` so no `Not available` level gets added. This is separate from `add_neither_option`. That field controls the choice-task opt-out.
- **Response format:** `discrete` records a choice. `probabilistic` asks for a probability split. Neither setting makes a special best-worst tool. Neither makes a full-ranking or quantity/frequency tool.
- **Population:** Pick a supported population mode first. Then add modeled traits. A modeled trait adds detail to respondents. It does not prove behavior-based recruitment. See [Design a population](/guides/design-a-population).
- **Repeat runs:** Keep the actual design and population settings. Keep the seeds, model, run ID, and artifacts too. Use [reproducible run controls](/guides/reproducible-runs) for paired tests. Repeating a setup does not preserve accuracy over time.
- **Uncertainty:** Keep three things apart. First, a confidence interval applies to an estimated effect. Second, respondent utilities can differ. Third, a calibrated forecast has its own uncertainty. The run's `confidence_level` is a summary label based on model fit. If you set that field at launch, it does not set the interval's confidence level. It does not guarantee accuracy.

### Read the analysis contract {#read-the-analysis-contract}

**Check each output's scale and limits before you name a business result.**

`get_analytics_metadata` gives the exact labels for the run. `get_market_share` compares full product setups. It uses the fitted respondent utilities.

Its shares depend on the set you send. `get_clusters_or_segments` finds preference patterns. Its sample-size limits still apply.

Two names need extra care. `get_posterior_distribution` sums up respondent utilities with empirical intervals. These are not population confidence intervals. They are not probability-point causal effects either.

The legacy `get_willingness_to_pay` tool returns categorical utility ratios. This is **not currency willingness to pay**.

A monetary premium needs a valid signed price slope. The slope must use currency units. You also need a suitable uncertainty calculation. Check the returned scale before you name a business metric.

## Turn a scenario into a prospective forecast {#turn-a-scenario-into-a-prospective-forecast}

**A fitted choice model lets you test an offer change first.** You can change the market after you check the model. This starts prospective decision analysis.

To forecast units, revenue, or contribution, link the model response to your market facts. State the market size and time period. Add availability and adoption/choice calibration. Add quantity, repeat behavior, and costs when they apply.

Check this link against relevant held-out human or market evidence. Carry uncertainty from the experiment and these inputs into the result.

For a rival price decision, keep the baseline assortment fixed. Change the rival's price within the modeled range. Then compare the new shares. Add market and cost inputs before you present a revenue or margin forecast.

If a new rival adds an untested attribute, revise the study. Also revise it if the decision context changes. Do not stretch the old answer without saying so.

One fitted model can now guide several decisions. Your team can inspect the conditions behind each answer. See [Causal and prospective analytics](/concepts/prospective-analytics).

It contrasts three tasks. These are watching behavior, estimating an intervention, and forecasting business results.

## Start with the decision you face

**Turn your decision into a study with clear inputs and an action threshold.** Pick a row. Fill in its inputs. Name the outcome and decision threshold.

Then [design the study](/guides/research-design) and review how it will run. Keep the result, its assumptions, and its validation evidence.

For a specialized study, use your [support request](mailto:support@subconscious.ai). Name the method you chose and the results you need.

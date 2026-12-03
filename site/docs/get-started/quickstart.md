---
id: quickstart
title: Quickstart
description: Authenticate, launch a Subconscious.ai experiment, and retrieve its run.
---
# Quickstart

Run one experiment and read its results in 4 steps.

## Before you start

Get an access token before you make any API calls. Open **[app.subconscious.ai/settings](https://app.subconscious.ai/settings)** and choose **Get Access Token**. Copy the token shown under **Your Access Token**. See [Authentication](/get-started/authentication) for more detail.

```bash
export SUBCONSCIOUS_TOKEN="your-token"
export SUBCONSCIOUS_API="https://api.subconscious.ai"
```

## 1. Check your credentials

List the trait catalogue to test your access. This is the cheapest call that needs authentication.

```bash
curl "$SUBCONSCIOUS_API/api/v1/traits" \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN"
```

A JSON array means the call worked and confirms your trait catalogue access. You get `401` when the bearer token has expired or is invalid. Check for missing credentials or limited access when you get `403`. Before you try again, read the response detail and the [authentication guide](/get-started/authentication).

## 2. Start an experiment

Start the run by sending your question and population choice. The example selects US adults with demographic rules. Check its [selection limits](/guides/design-a-population).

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

Use the run id in the response to track this run.

```json
{
  "wandb_run_id": "a1b2c3d4",
  "wandb_run_name": "eloquent-sunset-42"
}
```

:::caution Keep the original run identity
Keep polling with `in-queue`, `running`, or `unknown`. A missing result or client timeout is not proof that the run failed. Do not submit again until you know what happened to the first launch. See [Poll a run](/guides/poll-a-run).
:::

## 3. Wait for it

The design, population, and queue affect how long the run takes. Use the status response to check progress. It does not tell you exactly when the run will finish.

```bash
curl "$SUBCONSCIOUS_API/api/v1/runs/a1b2c3d4/status" \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN"
```

Poll every 30–60 seconds. Do not use a tight polling loop.

## 4. Read the results

Read the run for its effect estimates and experimental design.

```bash
curl "$SUBCONSCIOUS_API/api/v1/runs/a1b2c3d4" \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN"
```

See [How our tests work](/concepts/methodology) for the definitions of AMCEs and importance scores.

## Next

Choose the guide that fits your next task.

- [Your first experiment](/get-started/your-first-experiment): learn each step of the same flow.
- [Design a population](/guides/design-a-population): choose who will answer.
- [API reference](/api-reference/superego): find every published endpoint.

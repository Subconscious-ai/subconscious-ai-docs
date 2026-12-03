---
id: poll-a-run
title: Poll a run
description: Track the original experiment run, handle uncertain states, and verify its result artifacts.
---
# Poll a run

Save `wandb_run_id` from your launch response. Poll that ID until a final result arrives or your client stops waiting.

```bash
curl "https://api.subconscious.ai/api/v1/runs/$RUN_ID/status" \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN"
```

## Read the state

| State | Terminal | What to do |
| --- | --- | --- |
| `in-queue` | No | Wait for a worker and keep polling. |
| `running` | No | Keep polling the original run. |
| `unknown` | No | The status stores have insufficient evidence. Keep the ID; do not infer failure. |
| `finished` | Yes | Inspect the result and expected artifacts. |
| `failed` | Yes | Inspect the failure before designing a new run. |
| `crashed` | Yes | Inspect the failed run and contact support if needed. |
| `killed` | Yes | Execution was stopped; inspect available evidence. |
| `lost` | Yes | An existing non-terminal run record exceeded the six-hour grace window. Reconcile that run before retrying. |

Keep polling when a run that was not deleted returns `unknown` because status evidence is missing. This response is not a final failure. The run-details endpoint can return `404` before results exist. Check its retry details and continue polling status.

After deletion, status and details requests can return `404` because the run is no longer visible. By itself, `404` does not show the cause.

Stop polling if you deleted the run. Email [support@subconscious.ai](mailto:support@subconscious.ai) if you did not mean to delete it. Do not start a replacement automatically.

## Poll politely

Poll every 30 to 60 seconds, and set a limit on how long your client waits. The design, population, and queue affect completion time. If the client wait expires, save the run ID and poll again later. The server run continues after a client timeout.

## Inspect the result

```bash
curl "https://api.subconscious.ai/api/v1/runs/$RUN_ID" \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN"
```

The response puts the result inside `run_details`; check its evidence before you use it. Review the recorded design, population, and available artifacts in Analytics Studio or with the [customer MCP tools](/reference/mcp-tools).

A `finished` label by itself does not confirm that the expected evidence is present. Artifacts alone do not show that the experiment is valid. Use the [research validity checklist](/concepts/methodology#research-validity-checklist).

## Recover an ambiguous launch

Do not send the launch again automatically after a fixed delay. REST has no MCP draft-and-launch idempotency protocol. This retry can start a second experiment while the original one is still active.

Check Holodeck if the launch wait expires before you get an ID. Tell [support@subconscious.ai](mailto:support@subconscious.ai) roughly when you submitted the launch, and include any run ID you received. Confirm what happened to the first submission before you launch again. Never share your access token in that message.

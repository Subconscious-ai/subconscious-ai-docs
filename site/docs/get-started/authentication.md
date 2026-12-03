---
id: authentication
title: Authentication
description: Retrieve a Subconscious.ai API access token, use it as a bearer token, and handle authentication errors.
---
# Authentication

You need a bearer token for each published endpoint.

## Get your token

Get your token in **Settings**.

**→ [app.subconscious.ai/settings](https://app.subconscious.ai/settings)**

1. Sign in, then open **Settings**.
2. Find the access-token section and select **Get Access Token**.
3. Look below for **Your Access Token** to find the token. Use the copy button, then save it in a safe place.

:::tip Retrieving a token is not revocation
The button gets a token tied to your current signed-in session. Clicking it again does not confirm that an earlier copied token is revoked. If someone exposes a token, contact [support@subconscious.ai](mailto:support@subconscious.ai) for help to secure the account. Never put the token in your message.
:::

## Use the token

Add the token to the `Authorization` header on each request:

```bash
curl https://api.subconscious.ai/api/v1/traits \
  -H "Authorization: Bearer $SUBCONSCIOUS_TOKEN"
```

Expired or invalid bearer tokens return `401`. Requests with missing credentials or an unsupported authorization scheme can return `403`. A `403` can also mean your account lacks access to a protected resource.

This can happen even with a valid token. Check the response detail before you replace a token or ask for access.

## Keep it secret

Keep your token secret and treat it as a credential. It identifies your account. Its permissions also affect which resources you can use. Running experiments costs money.

- Never add it to a repository or a shared document.
- Store it in an environment variable or secret manager. Keep it out of source code.
- If you suspect a leak, stop sharing it. Contact support to ask about revocation.

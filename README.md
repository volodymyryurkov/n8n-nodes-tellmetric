# n8n-nodes-tellmetric

An [n8n](https://n8n.io/) community node for [Tellmetric](https://www.tellmetric.com), server-side ad attribution for Telegram and Discord funnels.

Send a conversion (a deposit, purchase or registration) from any n8n workflow. Tellmetric ties it to the ad click the person came from and reports it to Meta, TikTok, Google Ads, Snapchat, Reddit, Spotify and X through their conversion APIs.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Usage](#usage) · [Resources](#resources)

## Installation

In n8n, open **Settings → Community nodes → Install** and enter `n8n-nodes-tellmetric`. See the [community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/).

## Operations

**Event → Send**: records a conversion for a person and reports it to the ad platform the click came from.

| Field | Notes |
|---|---|
| Event Name | Required. For example `Lead`, `CompleteRegistration`, `Purchase`, `Deposit`. |
| Additional fields | Telegram User ID (Tellmetric finds the ad click the person joined or started your bot from), Click ID, Email, Phone, External ID, Value, Currency, Event ID (deduplication), First and Last Name. Email and phone are sent to the platforms hashed with SHA-256. |

The response contains `event_id`, `accepted` and `matched_click` (whether an ad click was found for the person).

## Credentials

1. Sign in to Tellmetric and open **Settings → Developers**.
2. Use your existing secret key, or create a new one and copy it (it starts with `tm_` and is shown once). A new key replaces the current one: the old key keeps working for 7 days, so update your other integrations in that time.
3. In n8n, create a **Tellmetric API** credential and paste the key. The credential test checks the key against `GET /track/key` without recording anything.

## Usage

A typical workflow: your platform, shop or CRM calls an n8n webhook on a first deposit, and this node sends `Deposit` with the person's Telegram user ID and the amount. Tellmetric matches it to the ad click and reports it to the platform that ran the ad.

## Resources

- [Tellmetric developer docs](https://www.tellmetric.com/developers)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## License

[MIT](LICENSE.md)

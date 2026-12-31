# n8n node: Twitter X.com Followers & Following Scraper

Scrape followers and following lists of any public Twitter (X.com) account by username, user ID or profile URL. Get full profiles with follower counts, websites and emails from bios. Filter by followers, verified, email or website before you pay. No login needed.

This community node runs the [Twitter X.com Followers & Following Scraper](https://apify.com/xtdata/twitter-x-followers-following-scraper?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-twitter-x-followers-following-scraper` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-twitter-x-followers-following-scraper` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/xtdata/twitter-x-followers-following-scraper?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Profile URLs**<br>`startUrls` | List |  | Profile URLs, for example https://x.com/apify. URLs such as https://x.com/apify/followers or /following work too. |
| **Usernames**<br>`usernames` | List |  | Twitter/X usernames, with or without @. You can combine them with user IDs and profile URLs. |
| **User IDs**<br>`userIds` | List |  | Twitter/X numeric user IDs. You can combine them with usernames and profile URLs. |
| **Get followers**<br>`getFollowers` | Boolean | `true` | Scrape the accounts that follow each user. |
| **Get following**<br>`getFollowing` | Boolean | `false` | Scrape the accounts each user follows. |
| **Max users per list**<br>`maxItems` | Number | `100` | Maximum number of followers (and of following) to deliver for each user. |
| **Minimum followers**<br>`minFollowers` | Number | `0` | Only deliver users with at least this many followers. |
| **Maximum followers**<br>`maxFollowers` | Number | `0` | Only deliver users with at most this many followers. |
| **Only verified**<br>`onlyVerified` | Boolean | `false` | Only deliver verified users (legacy verified or blue verified). |
| **Only with email in bio**<br>`onlyWithEmail` | Boolean | `false` | Only deliver users who have an email address in their bio. |
| **Only with website**<br>`onlyWithWebsite` | Boolean | `false` | Only deliver users who have a website in their profile. |
| **Max profiles checked per list**<br>`maxScanned` | Number | `0` | When filters are on, the Actor stops a list after checking this many profiles, even if fewer than Max users matched. Default: Max users per list x 5. |
| **Custom map function**<br>`customMapFunction` | Text |  | Function that takes each result object as argument and returns the object to save. It runs in an isolated process with plain JavaScript only (no modules, timers, Buffer or import). See the README for the available globals. It is not intended for filtering: if it returns nothing or fails, the origina |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "type": "follower",
  "id": "15742540",
  "name": "Tomasz Nowicki",
  "username": "tomnovy",
  "description": "Web Designer - Web Developer",
  "followersCount": 281,
  "followingCount": 317,
  "tweetCount": 5600,
  "likeCount": 1401,
  "listedCount": 0,
  "mediaCount": 430,
  "createdAt": "Tue Aug 05 22:14:20 +0000 2008",
  "location": "50.062005,19.943025",
  "verified": false,
  "isBlueVerified": false,
  "profileImageUrl": "https://pbs.twimg.com/profile_images/2119049397984006145/pj-dxUq7_normal.jpg",
  "profileBannerUrl": "https://pbs.twimg.com/profile_banners/15742540/1794055722",
  "profileUrl": "https://x.com/tomnovy",
  "protected": false,
  "pinned_tweet_ids_str": [
    "929081666970124288"
  ],
  "website": "https://theweb.art",
  "emails": [],
  "sourceUser": "n8n_io",
  "searchTerms": "n8n_io"
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): first release.

## Links

- [Actor on Apify Store](https://apify.com/xtdata/twitter-x-followers-following-scraper?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/xtdata/twitter-x-followers-following-scraper/issues)

## License

[MIT](LICENSE.md)

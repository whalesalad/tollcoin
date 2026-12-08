# Tollcoin

**An open protocol for paying for the internet with money, computation, or contribution.**

> The internet should reward creation, not exploitation.

**Website:** [tollcoin.org](https://tollcoin.org)  
**Status:** Concept and research initiative — pre-implementation  
**Purpose:** Public-interest internet infrastructure

For local preview, editing, and Cloudflare Workers deployment, see [Working on tollcoin.org](docs/website.md). The [pricing research notes](docs/pricing-research.md) document proposed publisher experiments.

## 1. The vision

The internet has developed a fundamentally adversarial economic model.

Website operators pay for servers, bandwidth, security, and content creation. Automated traffic consumes those resources, often without contributing anything in return. Meanwhile, legitimate visitors are subjected to intrusive advertisements, behavioral profiling, CAPTCHAs, cookie banners, and subscription paywalls. Publishers are forced to choose between giving their work away, selling access to their audience's attention, or locking content behind recurring subscriptions.

Tollcoin proposes another way: an open, interoperable mechanism for exchanging value for access to internet resources.

Instead of treating every visitor as either a potential advertising impression or a potential attacker, a website could offer a transparent toll. Visitors could pay that toll with money, perform useful computation, or redeem proof of a previous contribution to an approved project.

The goal is not to put a paywall in front of the entire internet. It is to give operators and creators an alternative to advertising, abusive automated traffic, and unnecessarily rigid subscription models, while preserving free access wherever publishers choose to offer it.

Over time, Tollcoin could help create an internet where:

- Automated clients contribute value in exchange for the resources they consume.
- Computational challenges produce useful output rather than disposable hashes whenever possible.
- Scientific and public-interest projects receive distributed computing capacity.
- Readers can purchase individual articles without subscribing to dozens of publications.
- Creators receive direct compensation without needing to sell their audiences to advertisers.
- Users control their spending, computing resources, and privacy.
- Websites, browsers, APIs, and autonomous agents exchange value through an open protocol rather than a proprietary payment network.

**Tollcoin is intended to be public-interest infrastructure, not a speculative cryptocurrency project.** Its organizational and legal structure remains to be established; the guiding intent is an open, public-benefit initiative with sustainable funding for its own operating costs.

## 2. Three ways to pay a toll

A participating resource advertises its access policy and the forms of payment it accepts. It may accept any combination of the following channels.

| Channel | What happens | Who benefits |
| --- | --- | --- |
| **Compute** | The client completes a newly assigned, verifiable computational task. | The website operator, a research project, or a job sponsor, according to the policy. |
| **Pay** | The client transfers a small monetary payment using a supported payment method. | The resource owner or creator. |
| **Contribute** | The client redeems a credit or presents an attestation for useful work completed previously. | An approved scientific, humanitarian, or public-interest project; the website voluntarily recognizes the contribution. |

### Compute: perform useful work now

A gateway issues a bounded computational challenge. The visitor's browser, native HTTP client, or authorized computing service executes the task and returns a verifiable result. Successful completion grants access under the gateway's policy.

The computation might contribute to a funded commercial job, cryptocurrency mining, open scientific research, or another approved workload. Traditional hash-based proof of work may be used as an initial anti-abuse mechanism or an optional fallback, but useful computation is the long-term objective.

### Pay: exchange money directly

A website can advertise a price for an article, API call, download, or other resource. A client pays through a compatible wallet or payment provider and receives access, without having to establish a separate account or subscription for every site.

The protocol should be payment-rail agnostic. Tollcoin may eventually have a native currency, but it should also support existing payment systems, stablecoins, and other compatible cryptocurrency settlement mechanisms. The interface should display clear, understandable prices rather than requiring users to understand blockchain mechanics.

### Contribute: redeem previous work

A user can perform useful computation independently of browsing the web. A trusted project verifier certifies accepted results and issues a signed contribution receipt or credit.

Participating websites may recognize credits from projects they support, such as medical research, mathematics, or open scientific infrastructure. Spendable credits must be protected against double redemption; non-spendable attestations may instead support a website's own contribution-based exemption policy.

This allows a website to express an explicit policy: “We accept monetary payment, new computational work, or proof that you have contributed to a cause we believe in.”

## 3. The entry point: bot protection that creates value

Tollcoin's first useful product should be an open-source alternative to computational anti-bot gateways such as [Anubis](https://github.com/TecharoHQ/anubis).

Existing proof-of-work gates make automated access more expensive by asking visitors to solve cryptographic puzzles. Those puzzles generally have no independent economic or scientific output. Tollcoin begins with that established access-control pattern and develops a mechanism for capturing the value of work wherever technically and economically possible.

The gateway should:

- Sit in front of existing websites and APIs as a reverse proxy or middleware layer.
- Apply configurable tolls based on resource cost, traffic behavior, and operator policy.
- Support browser-based and native programmatic clients without requiring crawlers to impersonate humans.
- Offer direct payment or contribution credits as alternatives to computation.
- Exempt trusted crawlers, accessibility-sensitive flows, public resources, and other traffic at the operator's discretion.
- Verify responses cheaply, enforce resource limits, and prevent replay.
- Report avoided origin traffic, completed work, useful results, costs, and actual revenue separately.

A crawler may solve a challenge, pay, present an accepted credit, or leave. Tollcoin cannot force an arbitrary HTTP client to execute code, prevent all denial-of-service traffic, or guarantee that a bot operator bears the cost of compromised hardware. It must complement conventional rate limiting and DDoS protection, not replace them.

This first product must be useful even if there is no Tollcoin currency, no large marketplace, and no browser integration beyond a standard web page. Operators should adopt it because it solves a problem they already have.

## 4. The second opportunity: an alternative to advertising and paywalls

Consider a reader following a link to an article at a newspaper. Today, they may encounter a subscription wall even if they only want to read that one article. They might leave, generating no revenue for the publisher and receiving no value themselves.

With Tollcoin, that publisher could instead offer one-time access for a clearly disclosed amount, such as $0.50. A compatible browser wallet could approve the purchase within a user-defined budget. Alternatively, the publisher might accept earned contribution credits or a computational toll if those options fit its economics.

The same wallet could work across news sites, independent blogs, podcasts, research archives, APIs, and other participating resources. Publishers would set their own prices and decide whether to continue offering subscriptions or free access.

A user might configure a monthly budget of $10 and authorize small purchases automatically, with explicit opt-in, per-site limits, transaction visibility, and a simple way to disable automatic spending. No separate subscription or payment account would be required at each participating site.

The objective is a low-friction exchange between the person consuming something and the person creating it, with less dependence on tracking, advertising intermediaries, and attention extraction.

**An important economic distinction:** a few seconds of commodity CPU work generally cannot produce $0.50 of recoverable mining revenue. Access worth that amount would normally require monetary payment, previously earned credits, a funded computational bounty, or an explicit publisher subsidy. A publisher can also choose to accept a smaller contribution as sufficient for access. Issuing a token does not itself create purchasing power or cash revenue.

Tollcoin must make these distinctions transparent. Its ambition is not to invent free money; it is to make value exchange more flexible, direct, and interoperable.

## 5. The third opportunity: a global useful-computation network

Many scientific and engineering problems can be partitioned into independent work units. A project supplies a dataset, an algorithm, and a definition of what constitutes a valid result. Many unrelated machines each complete a small portion, and the project aggregates the results.

Tollcoin could connect these workloads to the enormous, intermittent computing capacity already present in web traffic.

Potential applications include:

- Mathematical and combinatorial searches.
- Molecular scoring and selected drug-discovery calculations.
- Astronomical signal analysis.
- Monte Carlo simulations and statistical estimation.
- Matrix operations and similarity calculations on public datasets.
- Open internet measurement and other public-interest data analysis.

Projects such as [BOINC](https://boinc.berkeley.edu/), [Folding@home](https://foldingathome.org/), and [Gridcoin](https://gridcoin.us/) demonstrate pieces of this vision. Their existence does not mean their current workloads can be dropped directly into a short browser challenge. Molecular dynamics in particular may require long, sequential simulations and is more appropriate for persistent workers than transient page visits.

The marketplace should initially admit only vetted, auditable kernels and public or otherwise appropriately authorized data. Each job declares its input, output, execution limits, validation method, licensing, funding, and beneficiary. Tasks must have enough computational intensity to justify the cost of distributing and verifying them.

Projects may be funded by research sponsors or commercial bounties, or may request donated computing capacity. Scientific results and monetary rewards are distinct: a valuable contribution to research does not automatically generate cash for a website. Where monetary compensation is promised, a funded settlement mechanism must exist.

The potential scale is meaningful. One billion completed, half-second, single-core-equivalent tasks per day would represent roughly 5,787 continuously occupied CPU cores before communication, verification, redundancy, and other overhead. This is illustrative capacity, not a forecast of adoption or usable scientific throughput.

## 6. Technical architecture

Tollcoin should be a family of interoperable components, not a single monolithic platform.

```text
Browser / HTTP client / autonomous agent
                    |
             Tollcoin Gateway
                    |
      +-------------+-------------+
      |             |             |
   Compute         Pay        Contribute
      |             |             |
   Scheduler    Payment       Receipt / credit
      |         adapters         verifier
 Client runtime     |             |
      |             |             |
 Result verifier ---+------ Accounting / settlement
                    |
              Access pass
                    |
           Protected resource
```

### Gateway and access protocol

Initially operates at the HTTP application layer. A gateway may return an HTTP 402 response or a browser-compatible interstitial describing available toll options. Native clients can negotiate and redeem these options programmatically. This is a proposed protocol, not a claim that HTTP 402 has standardized these semantics today.

Assignments must be authenticated, bounded, and associated with the intended resource or access scope. Short-lived access passes should avoid unnecessary repeat challenges and remain subject to quota, expiration, and abuse controls. Existing web standards should be reused wherever practical.

### Client runtime

Use WebAssembly and Web Workers for bounded browser CPU execution, with WebGPU as an optional accelerator and native libraries or WASM runtimes for programmatic clients. The gateway must not depend on the browser being an honest or trusted execution environment.

Initial experiments should test reference task durations from approximately 100 milliseconds to several seconds. Challenge duration is a policy decision, not a universal constant. Mobile devices, accessibility needs, power consumption, and abandonment rates must inform sensible limits.

### Scheduler and workload exchange

Assign independent, appropriately sized jobs, cache reusable datasets and kernels, requeue abandoned tasks, track completion, and deliver validated results to the originating project. Separate immediate-access jobs from longer tasks used to earn credits in advance.

### Verification

The central challenge is verifying results substantially more cheaply than computing them. Candidate methods include mathematical verification shortcuts, cryptographic proofs, randomized audits, redundant computation, and signed attestations from trusted project verifiers.

A blockchain cannot establish scientific correctness on its own. It can help with ownership, transfers, and preventing double-spending after a result has been accepted. The gateway should not wait for an on-chain transaction for every HTTP request; prepaid balances, signed authorizations, or batched settlement can provide a faster path.

### Assets and accounting

Distinguish three concepts:

- **Tollcoin (working native currency concept):** a potentially transferable settlement asset; issuance, governance, liquidity, and funding are unresolved.
- **Contribution credits:** attestations or redeemable units of verified work, optionally restricted to particular causes and policies.
- **Toll passes:** short-lived credentials authorizing access to particular resources, independent of the payment method.

The protocol must work before a native currency exists. Use simple accounting and existing settlement rails in early experiments. Do not launch a token, solicit investment, or promise token appreciation as part of the initial website.

## 7. Principles

1. **Open by design.** Publish interoperable specifications and reference implementations. Avoid a mandatory proprietary gateway or wallet.
2. **Public benefit first.** Prioritize legitimate scientific output, fair compensation, and healthier internet economics over speculation.
3. **Explicit, bounded resource use.** Disclose computation and its beneficiary, obtain authorization for resource use, prohibit hidden or persistent mining, and offer cancellation and reasonable alternatives.
4. **Privacy by default.** No cross-site behavioral profiling as a condition of payment. Minimize telemetry and avoid creating a universal browsing identity. Be candid about payment-rail and network privacy limits.
5. **Publisher autonomy.** Operators decide what is free, what is tolled, and which currencies or causes they recognize.
6. **User autonomy.** Users control spending budgets, computation limits, and whether to participate. Protect accessibility and low-power devices.
7. **Economic and scientific integrity.** Do not equate token issuance with value creation. Verify useful results, prevent duplicate claims, and disclose funding and settlement assumptions.
8. **Pragmatism.** Make every stage independently useful. A working anti-abuse gateway is more valuable than an unimplemented universal currency.

## 8. Development roadmap

| Stage | Deliverable | What it must prove |
| --- | --- | --- |
| 0 — Establish | Public landing page at tollcoin.org, mission, working specification and research agenda. | The concept can be communicated honestly and attract useful collaborators. |
| 1 — Protect | Go reverse proxy, browser WASM challenge, native client, adaptive difficulty, replay protection, instrumentation. | Client-side work deters abusive requests without making the website unusable. |
| 2 — Compute | Scheduler, vetted kernel registry, first verifiable workloads, independent result validation. | Useful work can be distributed in short units at a favorable compute-to-verification ratio. |
| 3 — Contribute | Signed receipts, contribution credits, trusted issuer policies, redemption accounting. | Prior useful work can buy access without repeating computation. |
| 4 — Pay | Payment adapters, prepaid balances, one-time content purchases, wallet integration. | Low-value transactions can settle economically and with minimal user friction. |
| 5 — Expand | Independent publishers, research partners, crawler SDKs, open governance, browser integrations. | An interoperable ecosystem can sustain itself without lock-in. |
| Later — Evaluate | Native Tollcoin asset and/or independent settlement infrastructure, if justified. | A new asset adds real utility beyond existing payment rails. |

A first technical prototype could compare a traditional hash-based challenge against a deterministic, exact-arithmetic matrix multiplication task verified with Freivalds' algorithm. The latter provides a known verification shortcut and a useful path toward scientific kernels. Measure client cold start, bandwidth, actual computation, verification costs, fraudulent submissions, energy use, abandonment, and origin traffic savings. No production performance targets have been demonstrated yet.

An experimental deployment on a small, operator-authorized subset of web properties could provide real traffic data. Legitimate visitors and beneficial crawlers should be protected through exemptions and carefully controlled rollout policies.

## 9. Landing page implementation brief

**The immediate deliverable is a public concept website, not a functioning gateway, wallet, blockchain, or marketplace.** Its job is to explain the problem, communicate the vision, establish credibility, and attract interested website operators, researchers, and engineers.

### Suggested information architecture

1. **Hero:** one clear statement of the mission, a short explanation, and a link to the project vision or specification.
2. **The problem:** three connected failures — bots consume resources, ads monetize attention, and subscriptions block occasional readers.
3. **The solution:** introduce the toll as a transparent exchange and illustrate the three paths: Compute, Pay, Contribute.
4. **How it works:** a simple diagram showing a visitor, an access gateway, a payment or computation, and access to the resource; show the useful output or funds reaching the intended beneficiary.
5. **Two practical stories:** a crawler paying its way through a gate and a human buying a single article without subscribing. A third example can show a volunteer earning contribution credits through research.
6. **Why useful computation matters:** explain how independent micro-tasks could contribute to meaningful projects, without implying existing partnerships or working protein-folding integration.
7. **Where we start:** open-source bot protection first; useful work, credits, and payments next; broader ecosystem later.
8. **Principles and participation:** openness, consent, privacy, public benefit; invite developers, operators, and researchers to follow or contribute once real contact channels exist.

### Suggested hero copy

**A better way to pay for the internet.**

Pay with money. Pay with computation. Pay with contribution.

Tollcoin is an open initiative exploring a better exchange of value between the people who use the internet and the people who build it. Make automated traffic contribute, give creators a direct path to compensation, and put otherwise wasted computation to work on meaningful problems.

Primary CTA: **Explore the vision**  
Secondary CTA: **Read the proposal** (link to a real published proposal when available)

### Suggested closing copy

**The web should work for everyone.**

Let's build an internet where access is fair, contribution is meaningful, and the value we create goes to the people and projects that deserve it.

### Design direction

Build a restrained, modern, technically credible public-interest website. Think open standards organization or scientific infrastructure project rather than cryptocurrency exchange. Favor clear typography, generous whitespace, simple system diagrams, accessibility, and excellent mobile performance. Avoid speculative crypto imagery, coin-price graphics, neon trading dashboards, stock-photo clutter, and aggressive conversion tactics.

The website should demonstrate the project's values: no advertising, no hidden computation, no tracking by default, no unnecessary client-side JavaScript, and no manipulative sign-up flows. A static-first implementation is appropriate; choose the simplest maintainable stack. If an interactive explainer is included, it must be a simulation, not a live toll imposed on visitors.

### What not to claim

- Do not imply the protocol, gateway, coin, wallet, or marketplace is operational.
- Do not imply affiliation with research institutions, publishers, or prior-art projects.
- Do not imply that seconds of computation can fund arbitrary article prices.
- Do not claim bots can be forced to compute, advertising will disappear, or scientific benefits are guaranteed.
- Do not claim registered nonprofit status, a foundation, or formal governance until those actually exist.
- Do not advertise token sales, a ticker, airdrops, market value, or investment returns.
- Do not invent contact information, repository URLs, social handles, partnership logos, or launch dates.

### Acceptance criteria for the first website

A visitor should understand, in less than a minute, what Tollcoin is, why it exists, what the three payment channels are, why anti-bot middleware is the starting point, and why useful computing and direct micropayments are the long-term goals. The website should clearly indicate that the initiative is at the concept stage and make no claims beyond what has actually been built.

## 10. Prior art and further reading

These are related projects and technical starting points, not partners or endorsements:

- [Hashcash](https://hashcash.org/) — computational postage and proof of work.
- [Anubis](https://github.com/TecharoHQ/anubis) — computational challenges for web access.
- [BOINC](https://boinc.berkeley.edu/) — volunteer distributed computing.
- [Folding@home](https://foldingathome.org/) — distributed molecular dynamics research.
- [Gridcoin](https://gridcoin.us/) — cryptocurrency rewards for scientific computing.
- [WebAssembly](https://webassembly.org/) — portable execution of computational kernels.
- [x402](https://www.x402.org/) — emerging HTTP-based payment infrastructure.
- [Web Monetization](https://webmonetization.org/) — an adjacent approach to compensating web creators.

---

**The thesis:** The internet should not have to choose between being free and being extractive. An open protocol for monetary payments, useful computation, and verified contributions can give people and publishers more ways to exchange value on their own terms.

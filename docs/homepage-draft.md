# What if bots paid their way?

If you run a website, you spend time and money dealing with bots. Some hit your site hard enough to slow it down for the people you built it for. Others would gladly pay for the data, if you gave them a way to do it.

Tollcoin is an idea for letting websites earn money from automated traffic and control how fast it comes in. We think the same technology could let you buy a single newspaper article, or get access by contributing computer time to research.

## When a bot wants your data

Say you run a parts business. Your customers use your catalog to find what fits their equipment. A price comparison service wants to check the whole catalog every morning. You might welcome the business it sends your way. You still need the site to work when a customer comes in to place an order.

We’d like the catalog itself to be able to tell the crawler what access costs and how often it can come back. The person running the crawler could give it a budget and let it get on with the job. You could earn something from those requests without having to build a separate API or negotiate a deal with every service that comes along.

You’d still block traffic you don’t want. The difference is that you’d have something to offer the bots you’re happy to serve.

## When you just want one article

Maybe you read two or three stories a year from a particular newspaper. A subscription doesn’t make much sense for you. But someone spent a week reporting the story you came to read, and you’d happily pay a dollar for it.

<figure class="scene">
  <img src="/media/reader-paywall-720.webp" srcset="/media/reader-paywall-720.webp 720w, /media/reader-paywall-1440.webp 1440w" sizes="(max-width: 760px) 91vw, (max-width: 1150px) 64vw, 740px" width="1440" height="960" loading="lazy" decoding="async" alt="Over a reader’s shoulder, a newspaper article on a laptop is interrupted by a subscription offer.">
  <figcaption>An occasional reader reaches the subscription offer halfway through a story. <small>AI-generated illustration.</small></figcaption>
</figure>

Imagine opening the link, seeing the price, and approving it with a wallet you already use. You could read the story without creating another account. The paper would earn money from a reader who might otherwise have closed the tab.

What should a story cost? That’s for the publisher to figure out. A magazine could try fifty cents an article and see how readers respond. A newsletter could let people choose what to pay, perhaps with a ten-cent minimum. And if your daughter wrote the piece and you want to give twenty dollars, there’s no reason you should have to stop at fifty cents.

## How the two fit together

The crawler fetching a catalog and the reader opening a story both start by asking a website for a page. Tollcoin proposes adding a way for the website to answer that ordinary web request with its terms. A crawler could accept automatically within its budget. A reader could decide with a click. The site would still choose what to leave free.

Money is one thing a site could accept. Another is a small computing job that you agree to run. A third is proof of work you’ve already done for a project the site supports. [See how the three paths work](/proposal/#access-diagram).

## Where research comes in

There’s computing power sitting idle all over the world. Suppose you lend your computer to a project searching for a solution to a difficult math problem. If the project can verify your work and give you a receipt, a publisher could choose to accept that receipt for a story.

<figure class="scene">
  <img src="/media/research-lab-720.webp" srcset="/media/research-lab-720.webp 720w, /media/research-lab-1440.webp 1440w" sizes="(max-width: 760px) 91vw, (max-width: 1150px) 64vw, 740px" width="1440" height="960" loading="lazy" decoding="async" alt="Two researchers compare simulation plots on a monitor with figures in an open notebook.">
  <figcaption>A simulation can take many runs. Some of those runs could be shared across volunteered machines. <small>AI-generated illustration.</small></figcaption>
</figure>

Some jobs might fit into a short visit. Others, like simulations used to study how proteins fold or investigate possible drug treatments, could need hours on a machine someone volunteers. We want to find out which jobs actually make sense. You’d know what you were running, who it was for, and when it would stop.

The research gets useful work out of that exchange. A publisher that accepts the receipt is choosing to support the project. If the publisher is to earn money from the computation too, someone has to fund it.

## Where we’d start

Tollcoin is a proposal. The first thing we’d like to build is an open-source gateway that helps operators slow down costly automated traffic. We’d start by measuring what happens to the site and its regular visitors. Then we could test which requests are worth serving for payment and which computing jobs produce something useful.

If you run a site, publish stories, build crawlers, or have research that could use a few more machines, we wrote the [working proposal](/proposal/) so you can see what we have in mind. If you know someone who deals with one of these problems, [send them the idea](mailto:?subject=Tollcoin&body=https%3A%2F%2Ftollcoin.org%2F).

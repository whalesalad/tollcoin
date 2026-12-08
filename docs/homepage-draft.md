# What could count as payment on the web?

Say you’d pay a newspaper a dollar to read one story. A search engine would pay to index the paper’s archive. The paper could also offer you the story for lending your computer to a lab studying how proteins fold.

Tollcoin is a proposal for making those exchanges part of how a website works. A site could say what it accepts when someone asks for a page. It could sell access, recognize useful work, or keep the page free.

<nav class="story-links" aria-label="Explore the idea">
  <a href="#when-you-just-want-one-article"><svg viewBox="0 0 48 42" aria-hidden="true"><path d="M6 7h29v27H9a3 3 0 0 1-3-3z M35 12h6v19a3 3 0 0 1-3 3h-5 M12 14h16 M12 20h6v7h-6z M22 21h7m-7 5h7"/></svg><span>Buying one article</span></a>
  <a href="#when-a-bot-wants-your-data"><svg viewBox="0 0 48 42" aria-hidden="true"><path d="M5 12h25v21H5z M5 18h25 M11 8h24v21 M16 4h24v20 M11 24h10m-10 4h6"/></svg><span>Paying to crawl a site</span></a>
  <a href="#where-research-comes-in"><svg viewBox="0 0 48 42" aria-hidden="true"><path d="M6 7v27h35 M10 28l7-5 6 2 6-11 9-5"/><circle cx="17" cy="23" r="2"/><circle cx="29" cy="14" r="2"/></svg><span>Contributing to research</span></a>
</nav>

## When you just want one article

Maybe you read two or three stories a year from a particular newspaper. A subscription doesn’t make much sense for you. But someone spent a week reporting the story you came to read, and you’d happily pay a dollar for it.

<figure class="scene">
  <img src="/media/reader-paywall-720.webp" srcset="/media/reader-paywall-720.webp 720w, /media/reader-paywall-1440.webp 1440w" sizes="(max-width: 760px) 91vw, (max-width: 1150px) 64vw, 740px" width="1440" height="960" loading="lazy" decoding="async" alt="Over a reader’s shoulder, a newspaper article on a laptop is interrupted by a subscription offer.">
  <figcaption>An occasional reader reaches the subscription offer halfway through a story. <small>AI-generated illustration.</small></figcaption>
</figure>

Imagine opening the link, seeing the price, and approving it with a wallet you already use. You could read the story without creating another account. The paper would earn money from a reader who might otherwise have closed the tab.

What should a story cost? That’s for the publisher to figure out. A magazine could try fifty cents an article and see how readers respond. A newsletter could let people choose what to pay, perhaps with a ten-cent minimum. And if your daughter wrote the piece and you want to give twenty dollars, there’s no reason you should have to stop at fifty cents.

## When a bot wants your data

Say you run a parts business. Your customers use your catalog to find what fits their equipment. A price comparison service wants to check the whole catalog every morning. You might welcome the business it sends your way. You still need the site to work when a customer comes in to place an order.

<figure class="traffic">
  <img src="/media/catalog-traffic.svg" width="420" height="296" alt="A customer waits among crawler requests. A rate limit leaves fewer requests competing for the same catalog.">
  <figcaption>The parts business could charge for a crawl and set a pace that leaves room for customers.</figcaption>
</figure>

We’d like the catalog itself to be able to tell the crawler what access costs and how often it can come back. The person running the crawler could give it a budget and let it get on with the job. You could earn something from those requests without having to build a separate API or negotiate a deal with every service that comes along.

You’d still block traffic you don’t want. The difference is that you’d have something to offer the bots you’re happy to serve.

## Where research comes in

Suppose your lab has a mathematical problem it can break into a million small calculations. You could use more machines. Meanwhile, plenty of people would lend you time on theirs if they knew what the work was for. A participating site could offer one of your tasks when someone asks to read a page. Or someone could volunteer their machine overnight and use a receipt from your lab to read the next day.

<figure class="scene">
  <img src="/media/research-lab-720.webp" srcset="/media/research-lab-720.webp 720w, /media/research-lab-1440.webp 1440w" sizes="(max-width: 760px) 91vw, (max-width: 1150px) 64vw, 740px" width="1440" height="960" loading="lazy" decoding="async" alt="Two researchers compare simulation plots on a monitor with figures in an open notebook.">
  <figcaption>A simulation can take many runs. Some of those runs could be shared across volunteered machines. <small>AI-generated illustration.</small></figcaption>
</figure>

Some jobs might fit into a short visit. Others, like simulations used to study how proteins fold or investigate possible drug treatments, could need hours on a machine someone volunteers. We want to find out which jobs actually make sense. You’d know what you were running, who it was for, and when it would stop.

The research gets useful work out of that exchange. A publisher that accepts the receipt is choosing to support the project. If the publisher is to earn money from the computation too, someone has to fund it.

## How the exchanges fit together

A newspaper story and a parts catalog are both available through a web request. Today, the site on the other end rarely has a way to say “you can buy this page” that works for both a reader and a piece of software. Tollcoin proposes giving that request a common way to carry an offer and accept it.

The site could accept money, a small computing job the visitor agrees to run, or a receipt for useful work already done. The visitor would see what the exchange involves before agreeing. [Follow each path through the proposed gateway](/proposal/#access-diagram).

## Where we’d start

Tollcoin is a proposal. The first thing we’d like to build is an open-source gateway that helps operators slow down costly automated traffic. We’d start by measuring what happens to the site and its regular visitors. That would give us a place to test the broader idea. What price works for both the occasional reader and the publisher? Can a lab check donated calculations cheaply enough to use the results?

If you run a site, publish stories, build crawlers, or have research that could use a few more machines, we wrote the [working proposal](/proposal/) so you can see what we have in mind. If you know someone who deals with one of these problems, [send them the idea](mailto:?subject=Tollcoin&body=https%3A%2F%2Ftollcoin.org%2F).

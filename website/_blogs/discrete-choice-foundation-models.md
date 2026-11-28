---
title: "The unit of observation is not the row"
date: 2026-09-21
lang: en
nav_key: blogs
translation_key: discrete-choice-foundation-models
description: "The TabPFN-versus-hierarchical-Bayes comparison in discrete choice is not a model-versus-model result. It is a result about what counts as an observation."
---

Almost everything interesting in the recent work on tabular foundation models for discrete choice comes down to a question older than the models themselves: what is an observation?

A $2 yogurt means one thing on a shelf where it is the cheapest option and something else on a shelf where it sits beside a brand on sale for $1.50. Two shoppers facing an identical shelf behave differently if one returns to the same brand every week and the other takes whatever is on promotion. A record holding only the product and its price captures neither the comparison set nor the persistent preferences, so it discards most of what made the choice. The consequential question is not which model to apply but what to hand it.

[Tabular Foundation Models for Discrete Choice Estimation](https://arxiv.org/abs/2607.13314) makes this concrete. What it asks is not "how good is TabPFN" but "which information does a pretrained tabular model need in order to predict what an existing customer buys next?" That is the right question, and it is why the headline comparison is easy to misread. The 3.9% improvement in geometric mean probability and the sixteenfold speedup look like a scoreboard entry — this architecture, that pretraining, the usual race. Almost all of the underlying advantage, though, comes from a change in what the model is shown rather than from anything the model does differently. And the idea doing the work is a forty-year-old one in marketing science wearing new clothes.

## A row is a column, not a person

![Three-panel diagram showing one shopping occasion with a choice among three yogurts, two shoppers with different purchase histories, and the holdout comparison between TabPFN and hierarchical Bayes.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/discrete-choice/discrete-choice.svg){: style="width: 100%; max-width: 100%;"}

*Two sources of information sit behind one shopping occasion: the alternatives available, and the person choosing among them.*

In **long format**, a shopping occasion produces one row per available brand. The purchased brand gets a positive label and the alternatives get negative labels, so a generic classifier can score the rows — but a score is not a probability, and an extra step divides each score by the total across the available brands. The authors also add within-set features such as price rank, which lets a row carry information about the shelf around it.

In **wide format**, the whole shelf fits in a single row, with separate columns for each brand's attributes and the chosen brand as the label. The model produces one outcome per occasion, but it has to learn that two numbers in different columns are comparable prices. The **pairwise format** turns a purchase into comparisons between the chosen brand and each alternative; a price difference can enter directly, but the binary predictions then have to be recombined to recover probabilities over the full shelf. [Paper, §5.1–5.2](https://arxiv.org/html/2607.13314#S5)

Each of the three is defensible. None of them, on its own, keeps the shopper. Pooling rows without a consumer identifier teaches the model what people buy on average — a well-estimated population mean with no person attached to it. The respondent-categorical version keeps everyone in one shared table and links each shopper's rows through a categorical ID, so the model can recognise that several rows belong to the person whose next purchase it is trying to predict. Per-respondent in-context learning goes further and gives each shopper a private table containing only their own earlier purchases: personalization becomes direct, but a household with a thin history leaves the model very little to work with. [Paper, §5.3](https://arxiv.org/html/2607.13314#S5.SS3)

## The gains concentrate exactly where heterogeneity is hardest

The study follows 98 consumers who repeatedly bought one of four yogurt brands, with brand, price, and a newspaper-advertisement indicator as features. Each consumer's three most recent purchases are held back, and every method gets access to the earlier ones. [Paper, §6.1](https://arxiv.org/html/2607.13314#S6.SS1)

The best pooled TabPFN format improved on pooled multinomial logit by about 3.9% in the geometric mean probability assigned to the purchased brand. The strongest configuration used long rows, price rank, and a shopper ID in the shared context; with frozen pretrained weights it reached an average holdout log-likelihood of −0.648 and picked the right brand 77.2% of the time. The strongest hierarchical Bayesian benchmark — a mixed logit with a single normal distribution of preferences across consumers — reached −0.725 and 74.5%. Against that benchmark, the gain is about 8% in geometric mean probability and 2.7 percentage points of hit rate, or 3.6% relative. The reported run took 4.4 seconds against the benchmark's 70.4, roughly a sixteenfold speedup. [Paper, §6.2](https://arxiv.org/html/2607.13314#S6.SS2)

Here is the part I keep returning to. The advantage is concentrated in consumers with 11 to 40 recorded purchases. At the low end the Bayesian benchmark holds up better; at the high end it holds up better again. That is not a random split, and the obvious reading is the signature of heterogeneity estimation. A consumer with almost no history has little for anyone to estimate, so the hierarchical model wins by pooling. A consumer with a very long history is pinned down well enough that extra context stops adding information. The band in between is precisely where a persistent-coefficient model has something to learn and enough data to learn it from.

So the paper's central lesson is not that foundation models capture consumer heterogeneity. It is that heterogeneity is old, well understood, and expensive to re-estimate from scratch for every new dataset — and a pretrained model with a context window amortizes that estimation the same way it amortizes anything else, by doing it once and reusing it. Fine-tuning TabPFN v2.5 on panel data helps the shallowest group, those with 5 to 10 purchases, though the newer v2.6 with frozen weights stays stronger overall for the same representation. [Paper, §6.2–6.3](https://arxiv.org/html/2607.13314#S6.SS3)

That reframing relocates the paper's contribution. It is not a better estimator of choice but a new interface to an old one: fit the consumer-level structure once, and let each new table supply the evidence for who this particular shopper is.

## The holdout cannot test what a marketing decision needs

The comparison also flatters the pretrained model in a way that deserves stating. The holdout gives every predicted customer some prior history, which is exactly the regime in which hierarchical Bayes is weakest and a new customer does not yet exist. And the two approaches return different objects. Hierarchical Bayes hands back a posterior over preference parameters, which can be integrated forward to a shopper with no history at all; TabPFN hands back point predictions for shoppers it has already seen. If the eventual use is cold start, this comparison does not settle it — and cold start is the test that decides whether this is a marketing tool or merely a fast refit of a model the field already had.

The same gap reappears one level up. A model can use a sale price to predict which brand shoppers take during a promotional week, but that predicts what people did rather than estimating what a price cut would have done on an otherwise identical week. The second needs a design that isolates the change in price from the change in demand, and whether shoppers would skip the yogurt aisle entirely cannot be answered from a panel in which every occasion ended in one of four brands — the informative occasions are precisely the ones where nothing was bought.

None of this makes the paper wrong. It makes it a paper about one specific and useful part of the problem: given a table, how do you convert it into a good prediction of the next purchase? Answering that well is a prerequisite for the questions a pricing decision actually asks. A retailer deciding whether to run the promotion needs an elasticity, and an elasticity is not hiding inside a log-likelihood.

*[The next post takes the same question to interventions](/blogs/causal-foundation-models/): what happens to the amortization when the thing being predicted is not a choice but a counterfactual?*

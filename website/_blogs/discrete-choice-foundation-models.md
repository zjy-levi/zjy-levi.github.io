---
title: "Discrete choice is more than a table of rows"
date: 2026-09-21
lang: en
translation_key: discrete-choice-foundation-models
description: "Why consumer choice sets and persistent preferences matter for tabular foundation models."
---

Imagine seeing a $2 yogurt in a shopping record. At one store it is the cheapest option on the shelf. At another, it sits next to a brand on sale for $1.50. The focal yogurt has the same price in both cases, but that price means something different to the shopper. Now imagine two people facing exactly the same shelf. One comes back for the same brand every week. The other usually buys whatever is on promotion. A row describing the $2 yogurt misses both parts of the decision.

[Tabular Foundation Models for Discrete Choice Estimation](https://arxiv.org/abs/2607.13314) uses this problem to test TabPFN, a pretrained model that can make predictions from a table of labeled examples supplied at prediction time. The authors ask which information the model needs to predict what an existing customer buys next. In their yogurt panel, the biggest gains come from linking purchases to the people who made them.

![Three-panel diagram showing one shopping occasion with a choice among three yogurts, two shoppers with different purchase histories, and the holdout comparison between TabPFN and hierarchical Bayes.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/discrete-choice/discrete-choice.svg){: style="width: 100%; max-width: 100%;"}

*An illustration of the two sources of information available in a choice panel, followed by the study’s aggregate results for predicting the next purchases of existing customers.*

## What goes into a row?

In **long format**, a shopping occasion produces one row per available brand. The purchased brand gets a positive label and the others get negative labels. A generic classifier can score those rows, but it needs an extra step to turn the scores into probabilities that sum to one for the occasion. The authors divide each score by the total across the available brands. They also add within-set features such as price rank, which lets a row carry information about the shelf around it.

In **wide format**, the whole shelf fits in one row, with separate columns for each brand’s attributes and the chosen brand as the label. The model predicts one outcome for the occasion, though it has to learn how to compare prices stored in different columns. The **pairwise format** turns a purchase into comparisons between the brand chosen and each alternative. A price difference can enter directly, but those binary predictions have to be combined to recover probabilities for the full shelf. [Paper, §5.1–5.2](https://arxiv.org/html/2607.13314#S5)

Each format can still lose the shopper. Pooling rows without a consumer identifier teaches the model what people buy on average. In the respondent-categorical version, all shoppers’ earlier purchases sit in a shared table with a categorical ID linking each shopper’s rows. The model can pick up patterns across shoppers and recognize that several purchases came from the person whose next choice it is predicting. In per-respondent in-context learning, each shopper gets a separate table containing only their own earlier purchases. That makes personalization direct, but a household with little history gives the model few examples to work with. [Paper, §5.3](https://arxiv.org/html/2607.13314#S5.SS3)

## What happened in the yogurt panel?

The study follows 98 consumers who repeatedly bought one of four yogurt brands. The features include brand, price, and whether the product appeared in a newspaper ad. The researchers held back each consumer’s three most recent purchases and gave every method access to the earlier ones. The test predicts which brand an existing customer bought on a yogurt purchase occasion. [Paper, §6.1](https://arxiv.org/html/2607.13314#S6.SS1)

The best pooled TabPFN format improved on pooled multinomial logit by about 3.9% in the geometric mean probability assigned to the purchased brand. The strongest configuration used long rows, price rank, and a shopper ID in the shared context. With fixed pretrained weights, it reached an average holdout log-likelihood of −0.648 and picked the right brand 77.2% of the time. The strongest hierarchical Bayesian benchmark, a mixed logit with a single normal distribution of preferences across consumers, reached −0.725 and 74.5%. That is about an 8% gain in geometric mean probability and a 2.7 percentage point increase in hit rate, or 3.6% relative. The reported run took 4.4 seconds for TabPFN versus 70.4 seconds for the benchmark, about a sixteenfold speedup in this comparison. [Paper, §6.2](https://arxiv.org/html/2607.13314#S6.SS2)

The clearest advantage for that configuration came from consumers with 11–40 recorded purchases. The Bayesian benchmark held up better against it at the low and high ends. In a separate experiment, fine-tuning TabPFN v2.5 with panel data helped the shallowest group, with 5–10 purchases, even though the newer v2.6 model with fixed weights remained stronger overall for the same representation. [Paper, §6.2–6.3](https://arxiv.org/html/2607.13314#S6.SS3)

## What I take from it

What sticks with me is how much information a shopper ID can recover when previous purchases are already in the table. I’d look at the number of purchases per shopper before trying a more elaborate way to encode the shelf. I’d also want a separate test on new customers, since this holdout gives the model some history for everyone it predicts.

For pricing, I’d start with a different question. Suppose a retailer puts yogurt on sale in weeks when it expects unusually high demand. The model can use the sale price to predict the brand people buy those weeks. Estimating what a price cut would do on an otherwise identical week takes credible variation in price. Estimating whether shoppers would skip the yogurt aisle entirely would also require data on occasions when they bought none of the four brands. Those are the kinds of evidence I’d want before using choice predictions to estimate elasticities or consumer welfare.

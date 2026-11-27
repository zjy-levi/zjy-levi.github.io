---
title: "What Centaur learns from 160 psychology experiments"
date: 2026-11-25
lang: en
translation_key: centaur-human-cognition
description: "How Centaur learns to predict choices across psychology experiments, and what that tells us about modeling behavior."
---

Suppose you’re playing a game about flying a spaceship in search of treasure. Your first choice affects where you land, which in turn determines the options you get for your second choice. Now keep those rules and swap the spaceship for a magic carpet. Could a model that learned from people playing the spaceship version predict what people do in the carpet version? This is my favorite test in Marcel Binz and colleagues’ paper on Centaur. It takes the authors’ broad ambition of learning across psychology experiments and puts it to a test you can picture. [Binz et al., *Nature* (2025)](https://doi.org/10.1038/s41586-025-09215-4)

## Turn experiments into transcripts

A memory experiment might record whether someone recognizes a word. A decision experiment might record which option they choose after a run of good or bad outcomes. The raw data look different, yet both experiments can be written as a transcript of what someone was told, what they saw, and how they responded. Binz and colleagues used that common format to build Psych-101. The full corpus contains trial-by-trial records from 160 experiments, covering 60,092 participants and 10,681,650 choices. In text form that amounts to about 253.6 million tokens, the units a language model uses to read text. [Paper, Fig. 1](https://www.nature.com/articles/s41586-025-09215-4.pdf)

The team started with Llama 3.1 70B and fine-tuned it on those transcripts. They used quantized low-rank adaptation (QLoRA). This keeps the base model frozen in a lower-precision format to save memory and trains a small set of added weights called adapters. The instructions and the events leading up to a choice supplied context. The training signal came from the participant’s response. In effect, the model practiced giving a probability to each possible next choice, informed by what had happened to that point in the experiment. A shared format lets the same model practice on a recognition task in one transcript and a series of risky choices in the next. [Paper, “Model overview”](https://www.nature.com/articles/s41586-025-09215-4.pdf)

![Diagram of Centaur’s training and evaluation. Psych-101 contains 160 experiments, 60,092 participants, 10,681,650 choices, and about 253.6 million text tokens. Instructions, events, and trial-by-trial choices become transcripts for fine-tuning frozen Llama 3.1 70B with trainable adapters. Evaluation checks predictions for new participants, new cover stories, changed rules, and tasks outside Psych-101.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/centaur/centaur.svg){: style="width: 100%; max-width: 100%;"}

*Psych-101 puts different experiments into a shared text format. The tests ask how far the resulting choice predictions travel. Original diagram based on [Binz et al., Figs. 1–3](https://www.nature.com/articles/s41586-025-09215-4.pdf).*

## What changes at test time?

For the within-experiment evaluation, the authors trained on records from 90% of the participants in each experiment and held out the remaining 10% of participants. They then checked how well Centaur predicted responses from those people on familiar tasks. Centaur beat base Llama and typically did better than the models built for individual tasks. The authors then moved on to testing new versions of familiar experiments. Psych-101 included the spaceship version of the two-step task, while the magic-carpet version was held out for evaluation. The carpet version changed the **cover story**, the fictional setting that explains the task to participants, while keeping the two-step mechanics fixed. Another test changed the rules by adding a third option to a task about learning which options pay off. The authors also tested tasks outside Psych-101, including a logical reasoning experiment using questions based on the LSAT. [Paper, Figs. 2–3](https://www.nature.com/articles/s41586-025-09215-4.pdf)

In the magic-carpet test, Centaur scored better than base Llama and the task-specific cognitive model on the paper’s measure of how well each model assigned probability to the choices people made. The average negative log-likelihood was 0.51 for Centaur, 0.63 for Llama, and 0.61 for the cognitive model. Lower scores are better because the measure penalizes assigning low probability to the choice a person made. The result shows that fine-tuning improved predictions even after the familiar story cues changed. Each prediction started from the participant’s actual history.

The authors also ran separate simulations in a few experiments where Centaur’s own choices determined what happened next, so errors could carry forward from one trial to the next. Centaur’s advantage on held-out predictions varied by task. On one deep sequential decision task, the comparison with base Llama did not reach statistical significance (reported *p* = 0.144). [Paper, Figs. 2–3 and Extended Data Fig. 4f](https://www.nature.com/articles/s41586-025-09215-4.pdf)

## From choices to markets

I like the carpet test because it makes me ask what kind of change I want a behavioral model to handle. In this case, the researchers used new participants’ records to check how well the model predicted each choice from the preceding transcript. Estimating the effect of a price change is a different exercise. A store might lower prices at the same time that demand is falling. To learn what the price cut itself did, I would want evidence from a deliberate price experiment or another design that can isolate the change in price from the change in demand.

I’d also want to see what happens when people’s choices alter the situation that others face. A model might predict which product a shopper picks given today’s prices and stock. If a lot of shoppers make the same choice, the item might sell out, other shoppers might switch products, and sellers might change their prices. The market prediction depends on those interactions and on how they unfold over time. I see Centaur as a candidate for the individual choice component of such a model, with its own tests needed once those choices start changing the world the model sees.

My takeaway is that it’s worth treating the records from past experiments as material for predicting choices in future ones. I’d use a model like Centaur as a benchmark when designing an experiment. If a simple theory and Centaur make different predictions about a particular trial, that gives me a place to look more closely at what people actually do.

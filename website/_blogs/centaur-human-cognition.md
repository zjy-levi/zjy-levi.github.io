---
title: "Likelihood is not a theory of decision"
date: 2026-11-25
lang: en
nav_key: blogs
translation_key: centaur-human-cognition
description: "Centaur's magic-carpet test is the right test, but a negative log-likelihood cannot distinguish a theory of how people decide from a distribution over what they choose."
---

Centaur's most useful result is also the least quotable one.

It is not that a language model fine-tuned on 253.6 million tokens of human choices beats base Llama on psychology experiments. That is the headline, and headlines are cheap. The useful result is a held-out experiment in which the fictional setting of a decision task was changed while its structure was held fixed — and the model still predicted people's choices better than a model built to explain that task. Hold on to that: it is the most interesting thing in the paper and the thing most likely to be over-read.

## One corpus, many experiments

A memory experiment might record whether someone recognizes a word. A decision experiment might record which option they choose after a run of good or bad outcomes. The raw data look nothing alike, yet both can be written as a transcript of what someone was told, what they saw, and how they responded. That shared format is the enabling move, and why the paper can make a generalization claim almost no psychology paper makes.

Binz and colleagues used it to build [Psych-101](https://doi.org/10.1038/s41586-025-09215-4): trial-by-trial records from 160 experiments, covering 60,092 participants and 10,681,650 choices — about 253.6 million tokens, the units a language model reads. [Paper, Fig. 1](https://www.nature.com/articles/s41586-025-09215-4.pdf)

The team started from Llama 3.1 70B and fine-tuned it on those transcripts using quantized low-rank adaptation (QLoRA), which keeps the base model frozen in a lower-precision format and trains a small set of adapter weights. Instructions and the events leading up to a choice supplied the context; the participant's response supplied the training signal. In effect the model practiced assigning a probability to each next choice, informed by what had happened up to that point. Because the format is shared, the same model could practice a recognition task in one transcript and risky choices in the next. [Paper, "Model overview"](https://www.nature.com/articles/s41586-025-09215-4.pdf)

![Diagram of Centaur's training and evaluation. Psych-101 contains 160 experiments, 60,092 participants, 10,681,650 choices, and about 253.6 million text tokens. Instructions, events, and trial-by-trial choices become transcripts for fine-tuning frozen Llama 3.1 70B with trainable adapters. Evaluation checks predictions for new participants, new cover stories, changed rules, and tasks outside Psych-101.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/centaur/centaur.svg){: style="width: 100%; max-width: 100%;"}

*Psych-101 puts different experiments into a shared text format. The tests ask how far the resulting choice predictions travel. Original diagram based on [Binz et al., Figs. 1–3](https://www.nature.com/articles/s41586-025-09215-4.pdf).*

The within-experiment evaluation is conventional: train on 90% of participants in each experiment, hold out the rest, and check how well the model predicts responses from those people on familiar tasks. Centaur beat base Llama and typically did better than the models built for the individual tasks. [Paper, Figs. 2–3](https://www.nature.com/articles/s41586-025-09215-4.pdf)

## The carpet test is the right test

The within-experiment test is close to trivial by construction: the model has seen the instructions, the payoffs, the trial order, and the answer format; what is left to predict is the noise. The cover-story test is not.

The setup is worth making concrete, because it is the kind of experiment you can picture once and believe. You are playing a game about flying a spaceship in search of treasure. Your first choice affects where you land, which determines the options for your second. Now keep those rules and swap the spaceship for a magic carpet. Psych-101 contains the spaceship version, trained on; the magic-carpet version was held out. The carpet version changed the **cover story** — the fictional setting that explains the task to participants — while keeping the two-step mechanics fixed. Another test changed the rules by adding a third option to a task about learning which options pay off, and a third set went outside Psych-101, including logical reasoning based on LSAT questions. [Paper, Figs. 2–3](https://www.nature.com/articles/s41586-025-09215-4.pdf)

On the magic-carpet test, Centaur scored better than base Llama and than the task-specific cognitive model on how well each assigned probability to the choices people actually made. The average negative log-likelihood was 0.51 for Centaur, 0.63 for Llama, and 0.61 for the cognitive model. Lower is better, because the measure penalizes assigning low probability to the choice a person made. Fine-tuning preserved prediction quality even after the familiar story cues changed.

Look at those three numbers more carefully, because they contain uncomfortable news about cognitive modeling. The task-specific cognitive model beats base Llama by 0.02 nats — the entire contribution of a hand-built theory of two-step choice on this task, over a general-purpose model never told what the task was. Centaur beats the cognitive model by 0.10 nats — five times the margin — and not by being a better theory, but by having seen 10,681,650 human choices. If the implicit structure of a task's rewards is learnable from data, a model that has read enough of it will quietly absorb the structure a hand-written model was built to encode. That is a real result about the economics of theory-building, and deserves to be stated more plainly.

## What the p-value of 0.144 does — and does not — tell us

Some tasks did not go this way.

The paper reports two distinct evaluations here. In separate open-loop simulations, Centaur generated behavior in three experimental paradigms, and the authors compared the resulting statistics with those of human participants. They also tested choice prediction on six paradigms absent from Psych-101. On one deep sequential decision task, Centaur's negative log-likelihood was not significantly better than base Llama (*p* = 0.144). That result belongs to the held-out prediction test; it is not a score for the simulations. [Paper, Fig. 2 and Extended Data Fig. 4f](https://www.nature.com/articles/s41586-025-09215-4.pdf)

The p-value is narrower than it may sound: on one unseen task, the evidence did not establish a prediction advantage over base Llama. It does not show that Centaur's separate simulations failed. Those simulations offer evidence about behavior in the tested tasks, while a model of a changing market would need another test: let shoppers, firms, and the environment respond to one another over time, then compare the resulting paths with observed data collected under the same feedback structure. That is the gap I want this series to keep in view.

## A distribution is not a policy

There is a second, quieter limit — the one that matters for anything built on top of this work.

The carpet test establishes that Centaur carries structure across a change of surface. What it cannot establish is that the structure it carries is a *theory* of how people decide. A cognitive model is a theory: its parameters mean something, it makes predictions that can fail, and failure tells you which assumption was wrong. Centaur is a distribution: it can match the cognitive model's likelihood without sharing any of its structure, and when the two disagree there is no principled way to say which is mistaken about the world and which merely less accurate. That is a real loss, and it is invisible in a negative log-likelihood.

For marketing the difference is not academic. Predicting which yogurt a shopper buys next, given the shelf and the shopper's history, is a statement about a distribution over choices. Estimating what a price cut does to that probability is a statement about a *response to an intervention*, and the intervention changes the environment the shopper reasons about — the shelf, the prices, possibly what competitors do next. What an agent needs in order to be simulated inside a market is not a likelihood over choices but a policy: a rule that maps a situation to an action, and a way to apply it again to the situation its own action created. Whether such a policy reproduces human market behavior calls for a separate test of the trajectories it generates against people under the same feedback structure.

So what I want from the next version is not a better likelihood. I want a demonstration that the model can be *run* as an agent: its choices fed back into the task, the resulting state fed back into the model, and the whole loop scored against human data collected under the same feedback structure. That is a harder benchmark than anything in this paper, and the one that would license the larger project.

*[The next post takes these papers together and asks what a social science foundation model would actually have to learn](/blogs/social-science-foundation-model/) — and which of its three levels of ambition is the one nobody has solved.*

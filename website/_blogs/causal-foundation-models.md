---
title: "Amortization moves cost, it does not remove it"
date: 2026-09-22
lang: en
nav_key: blogs
translation_key: causal-foundation-models
description: "CausalFM amortizes estimation but not identification, which makes the choice of prior over structural causal models the real content of the method."
---

Pretrained estimators are cheap because they have already paid for the learning. Hand one a table it has never seen and it produces an answer without fitting new weights: the cost of learning an estimation procedure has been spread across every dataset it will later encounter. That is amortization, and it converts a per-study expense into a one-time one.

It is also easy to over-read. Amortization moves cost; it does not remove it, and in causal inference the cost it fails to remove is the expensive one.

Yuchen Ma, Dennis Frauen, Emil Javurek, and Stefan Feuerriegel's ICLR 2026 paper introduces CausalFM, a framework for training models that estimate treatment effects on new datasets without fitting new weights for each dataset. [ICLR 2026 proceedings](https://proceedings.iclr.cc/paper_files/paper/2026/hash/7f8cabaf2de70e1a9d3eb187f02bd58c-Abstract-Conference.html) The question worth pressing is what exactly gets amortized, and what gets left behind.

## A prior over worlds

Consider a university that wants to know whether attending tutoring improves exam scores. Students who attend may be more motivated, or may be struggling more than their classmates, and either difference shows up in the outcome. What the university wants is how the same students would have scored with and without the tutoring — which requires a reason to believe some comparison in the data can stand in for the intervention. Then there is a long road from data to estimate.

CausalFM attacks the second half of that road by borrowing an idea from meta-learning. Imagine teaching a model to predict bus journey times, inventing many towns: in some, distance explains nearly all of the travel time; in others, rush hour or the number of stops dominates. For each town you show a small table of completed journeys and ask for travel times on another journey. Across many such exercises the model learns to read the supplied table as evidence about what kind of town it faces, and applies that to a new table without touching its weights.

That is a prior-data fitted network, or PFN. The **prior** is a distribution over the mechanisms that generated the practice tables; training teaches the network to approximate the Bayesian predictive distribution under that prior, with each new table as evidence about which mechanisms are plausible. The expensive learning happens once, up front. Every subsequent table still changes the answer, because it is part of the input.

To turn the exercise into causal estimation, CausalFM uses structural causal models, or SCMs, which specify which variables influence which others and how each is generated. The authors sample mechanisms with Bayesian neural networks inside a structure respecting the assumptions of the chosen causal setting. A simulated world can then yield both an observational table — where treatment arrives through the usual assignment process — and a causal training target, computed by setting treatment in the simulator. The model learns from many such pairs, and at inference receives a new table and a query, such as the average effect for people with given characteristics. [Paper, sections 3–5](https://proceedings.iclr.cc/paper_files/paper/2026/file/7f8cabaf2de70e1a9d3eb187f02bd58c-Paper-Conference.pdf)

![Two-stage CausalFM workflow. During pretraining, causal assumptions constrain the simulator, which supplies observational tables and intervention targets to train the model. For a new study, a defensible design determines which pretrained estimator to use with the observed table and query.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/causal-foundation-models/causal-foundation-models.svg){: style="width: 100%; max-width: 100%;"}

*The simulator supplies causal answers during training. A new study needs its own justification for the assumptions behind the chosen estimator.*

## The prior is the method

A pretrained causal estimator is a compressed answer to a question nobody writes down: what kind of world am I in? The prior over SCMs is where the content of the method actually lives. The estimator is downstream of the prior; if the prior covers the wrong worlds, no amount of estimation competence rescues the answer.

The paper trains separate models for three settings, each giving the observed variables a different role.

- **Back-door adjustment** compares treated and untreated people who share measured characteristics, which must account for all confounding, with both treatment options represented wherever an effect is estimated.
- **Front-door adjustment** uses a measured mediator that carries the entire effect of treatment. The treatment-to-mediator relationship must be free of confounding after conditioning on the covariates; those covariates and treatment must suffice to adjust for confounding between mediator and outcome; and the data must cover both treatment options and the relevant mediator values for the groups compared. The setup can accommodate hidden confounding between treatment and outcome.
- **Instrumental variables** use variation that shifts treatment without directly changing the outcome — a campus lottery that offers some students a tutoring slot, say. This setting also requires conditional independence from hidden confounders, an additive outcome structure, and a condition that the instrument moves treatment in sufficiently informative ways.

Here is what amortization does not touch: the choice among the three settings is made by the analyst, not by the model. What CausalFM amortizes is estimation *within* a design. The design itself — and the assumption set with it — remains a separate, unbudgeted, and considerably more expensive step. Identification asks whether the effect has a unique answer given the observed population and the design assumptions; estimation asks how to recover that answer from a finite sample. CausalFM makes the second cheap and leaves the first where it was.

## Reading the benchmark honestly

Known effects make the experiments easy to score. The authors evaluate on synthetic data and a semi-synthetic Jobs dataset, where outcomes are generated so estimates can be compared against known effects. The results are competitive against estimators fitted to each task, with rankings varying by setting. In the continuous-instrument benchmark, for example, DeepIV reports a lower mean error than CausalFM. [Paper, section 6 and tables 2–4](https://proceedings.iclr.cc/paper_files/paper/2026/file/7f8cabaf2de70e1a9d3eb187f02bd58c-Paper-Conference.pdf)

That DeepIV result deserves to be read as the method working rather than failing. A fixed prior necessarily under-covers some regions of world-space, and the continuous-instrument setting surfaces that first: the more demanding the instrument, the more the estimator depends on how it enters the outcome equation, and a shared prior has to compromise. The honest summary of these tables is not "pretrained estimators match bespoke ones." It is closer to "a shared prior matches bespoke estimators on the slice of world-space it was trained to cover, and the boundaries of that slice are visible in the tables." That is a less quotable sentence and a far more useful one. It also tells you how to use the model: a default estimator whose competence has a shape, and you should look at that shape before reaching for it.

A second caveat from the authors: these experiments test the recovery of effects in benchmark designs, with real A/B validation left for future work. Every number in those tables is a comparison against a truth planted by the same simulator that produced the training data. The benchmark measures whether the estimator recovers what its own world contains; it cannot tell you whether that world resembles a store.

## The lottery still has to be an instrument

What I take from this is narrow and durable. The reusable thing is not the model but the possibility of sharing one estimator across studies without refitting, making cross-study comparisons cheaper and less noisy than a patchwork of bespoke fits — a real gain for a field that has paid for causal estimates one study at a time.

But the precondition is unchanged, and was unchanged before amortization: somebody has to justify why the assignment process supports the causal assumptions, and why the simulator's range of practice problems is a reasonable stand-in for the data. Whether a campus lottery affects exam scores through tutoring alone is not a question a foundation model can answer. It is a question about how that lottery and that tutoring program actually work, and no amount of pretrained estimation will help until someone who went to the campus has answered it.

*[The next post turns to the case where the object being predicted is a person rather than an effect](/blogs/digital-twins-and-distortion/), and where the distance between a good average and a good individual turns out to be much larger than the average suggests.*

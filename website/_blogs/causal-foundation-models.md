---
title: "Causal foundation models still need causal design"
date: 2026-09-21
lang: en
translation_key: causal-foundation-models
description: "How CausalFM learns to estimate treatment effects, and why the study design still has to identify them."
---

Suppose a university wants to know whether attending tutoring improves exam scores. The students who attend might be more motivated, or they might be struggling more than their classmates. Either difference could show up in the scores. The university wants to know how the same students would score if they attended tutoring versus if they did not. That question requires a reason to believe some comparison in the data can stand in for the intervention. Once you have that reason, there is still plenty of work in turning the data into an estimate.

Yuchen Ma, Dennis Frauen, Emil Javurek, and Stefan Feuerriegel ask whether we can do much of that second job ahead of time. Their ICLR 2026 paper introduces CausalFM, a framework for training models that estimate treatment effects on new datasets without fitting new model weights for each dataset. [ICLR 2026 proceedings](https://proceedings.iclr.cc/paper_files/paper/2026/hash/7f8cabaf2de70e1a9d3eb187f02bd58c-Abstract-Conference.html)

## Learning from practice tables

Imagine teaching a model to predict how long a bus journey will take. You invent many towns. In some, distance explains most of the travel time. In others, rush hour or the number of stops matters more. For each town, you show the model a small table of completed journeys and ask for a distribution of travel times for another journey. Across many exercises, the model learns to use the supplied table to judge what kind of town it is looking at. Given a new table, it can use the examples in that table without updating its weights.

That is the idea behind a prior-data fitted network, or PFN. The **prior** is a probability distribution over the mechanisms used to generate the practice tables. Training teaches the network to approximate a Bayesian prediction under that prior, using the new table to update which mechanisms are plausible. The expensive learning happens up front. Each new table still affects the answer, because it is part of the model’s input.

## Building causal assumptions into the practice tables

To turn that exercise into causal estimation, CausalFM uses structural causal models, or SCMs, to generate its practice tasks. An SCM specifies which variables directly influence others and how each variable is generated. The authors sample mechanisms using Bayesian neural networks within a structure that respects the assumptions of the chosen causal setting. A simulated world can yield both an observational table, where people receive treatment through the usual assignment process, and a causal training target, computed by setting treatment in the simulator. The model learns from many such pairs. At inference time, it gets a new observational table and a query, such as the average effect for people with a given set of characteristics. [Paper, sections 3–5](https://proceedings.iclr.cc/paper_files/paper/2026/file/7f8cabaf2de70e1a9d3eb187f02bd58c-Paper-Conference.pdf)

![Two-stage CausalFM workflow. During pretraining, causal assumptions constrain the simulator, which supplies observational tables and intervention targets to train the model. For a new study, a defensible design determines which pretrained estimator to use with the observed table and query.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/causal-foundation-models/causal-foundation-models.svg){: style="width: 100%; max-width: 100%;"}

*The simulator supplies causal answers during training. A new study needs its own justification for the assumptions behind the chosen estimator.*

The paper trains separate models for three settings. Each gives the observed variables a different role.

- **Back-door adjustment** compares treated and untreated people with the same measured characteristics. The design needs those characteristics to account for all confounding, and both treatment options must be represented where you want to estimate the effect.
- **Front-door adjustment** uses a measured mediator that carries the entire effect of treatment. The treatment-to-mediator relationship must be free of confounding after conditioning on the measured covariates. Those covariates and treatment must also suffice to adjust for confounding between the mediator and the outcome. The data also need to cover both treatment options and the relevant mediator values under each option for the groups being compared. The setup can then accommodate hidden confounding between treatment and outcome.
- **Instrumental variables** use variation that shifts treatment without directly changing the outcome. For example, a lottery could offer some students a tutoring slot and thereby change who attends. The paper’s IV setting also requires conditional independence from hidden confounders, an additive outcome structure, and a condition that the instrument moves treatment in sufficiently informative ways.

Identification asks whether the causal effect has a unique answer given the population distribution of the observed variables and the design assumptions. Estimation asks how to recover that answer from a finite sample. CausalFM amortizes estimation by spreading the cost of learning an estimation procedure over many future datasets. Whether a campus lottery affects scores through tutoring alone remains a question about how that lottery and tutoring program work.

## What I take from the benchmarks

Known effects make the experiments easy to score. The authors evaluate on synthetic data and a semi-synthetic version of the Jobs dataset, where they generate outcomes so they can compare estimates with known effects. The results are competitive against estimators fitted to each task, with the rankings varying by setting. In the continuous-instrument benchmark, for example, DeepIV reports lower mean error than CausalFM. These experiments show how well the pretrained models recover effects in the benchmark designs. Performance on real interventions with independently established effects remains an open question. [Paper, section 6 and tables 2–4](https://proceedings.iclr.cc/paper_files/paper/2026/file/7f8cabaf2de70e1a9d3eb187f02bd58c-Paper-Conference.pdf)

I came away most interested in what becomes reusable. I can imagine reaching for a pretrained estimator after working out why a lottery is a valid instrument and which students’ effects the design can identify. At that point, using a common estimator across studies could save time and make comparisons easier. I would still want the study to explain why its assignment process supports the causal assumptions and why the simulator’s range of practice problems is a reasonable fit for the data.

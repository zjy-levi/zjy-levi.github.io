---
title: "Getting the average right is not getting a person right"
date: 2026-11-24
lang: en
nav_key: blogs
translation_key: digital-twins-and-distortion
description: "Digital twins recover a little over half of the signal humans get from re-answering their own questions, and the shape of the remaining error turns out to be one pathology wearing five disguises."
---

A digital twin that scores 71.72% on a battery of held-out survey tasks looks like a predictive success. Read against the right benchmark, it is closer to a 55% answer.

This is the arithmetic Figure 2 invites but does not perform. Three numbers appear there: digital-twin accuracy at 71.72%, human test-retest accuracy at 81.72%, and uniform random guessing at 59.50%. Random guessing and the human retest bracket what is achievable. The twin sits 12.22 points above chance and 10.00 below the ceiling. In units of the achievable range, it recovers (71.72 − 59.50) / (81.72 − 59.50) = 12.22 / 22.22 ≈ 55% of the signal a human recovers by answering the same question twice.

Fifty-five percent is not catastrophic. It is roughly what you would expect from a model that has learned the population well and the individual person less well — which is what the rest of the paper finds.

But "how accurate is the twin" hides a more important distinction. A survey of 2,058 people, and one in which you shuffle the predicted answers among respondents — preserving the mean exactly and destroying every individual prediction — produce very different summaries. The first gets the group right. The second gets nobody right. No marginal accuracy figure separates them, and that gap is where usefulness lives.

## A history is only useful if the question comes back the same way

Toubia and colleagues' Twin-2K-500 database follows 2,058 U.S. participants who completed four survey waves. Their records cover more than 500 questions on demographics, personality, cognition, and economic preferences, plus behavioral experiments and a pricing survey. The database preserves the questions each participant saw, the options they were given, and their answers — which makes it possible to compare different ways of presenting the same history against the same held-out answers. [Twin-2K-500, *Marketing Science*](https://doi.org/10.1287/mksc.2025.0262)

In the demonstration, the model is shown the participant's answers from the first three waves, with 88 evaluation questions across 17 tasks held back. In wave four, people faced those tasks again under the same conditions, and their repeat answers supply the human benchmark: how consistently people reproduce their own answers. For a binary item, accuracy means an exact match; for a numerical item, a prediction earns partial credit by how close it comes to the recorded answer. [Twin-2K-500, sections 3–5](https://doi.org/10.1287/mksc.2025.0262)

![Horizontal bar chart comparing digital-twin accuracy, human test-retest accuracy, and random guessing for 17 tasks. The chart marks averages of 71.72%, 81.72%, and 59.50%, respectively.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/digital-twins/twin-2k-500-task-accuracy-fig2.jpg){: style="width: 100%; max-width: 100%;"}

*Reproduced from Toubia et al. (2025), Fig. 2. Marketing Science. Copyright © 2025 The Author(s). <https://doi.org/10.1287/mksc.2025.0262>, used under a Creative Commons Attribution License: <https://creativecommons.org/licenses/by/4.0/>.*

Figure 2 reports the 71.72%, 81.72%, and 59.50% averages. The average also conceals a wide range: for pricing, the twins gain substantially over random guessing while leaving a large gap to the human retest. [Twin-2K-500, Fig. 2](https://doi.org/10.1287/mksc.2025.0262)

## The five distortions are one pathology

Peng and colleagues took those same histories into a new set of experiments. Each twin had access to more than 500 prior answers from its human counterpart, and the researchers compared predictions against people's answers on 164 outcomes across 19 preregistered substudies. The cumulative count was 13,506 human participants, drawn from 1,784 unique Twin-2K-500 participants who could appear in several substudies. [Digital Twins Are Funhouse Mirrors, *Science Advances*](https://doi.org/10.1126/sciadv.aeh8260)

![Diagram showing two uses of the same survey histories. Toubia and colleagues compared predictions and repeat human answers against held-out survey responses. Peng and colleagues compared twin predictions with human answers on new study outcomes.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/digital-twins/digital-twins.svg){: style="width: 100%; max-width: 100%;"}

*The same histories feed two evaluations: one scores answers on held-out tasks, the other measures how well twins capture differences among people.*

The twins were only modestly more accurate than the base model without individual histories, and the average correlation between predicted and observed answers was about **0.20**. Correlation is the right measure: it asks whether predicted differences track actual differences across people. A model can be positively correlated while exaggerating everyone's support for a policy, and it can reproduce the sample mean perfectly while carrying no information about who supports it more strongly. That second failure is invisible to the mean, and it is what the five recurring distortions describe. [Peng et al., full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13537255/)

- **Insufficient individuation.** Twins' answers were less spread out than human answers; people who differed sharply could get similar predictions.
- **Stereotyping.** Predictions could exaggerate demographic differences while smoothing over differences among people within those groups.
- **Representation bias.** Predictions tended to be more accurate for some groups, including participants with higher education or higher incomes.
- **Ideological bias.** Answers reflected recurring slants, including more favorable views of technology in some settings.
- **Hyper-rationality.** Twins could answer as if their counterparts knew more or reasoned more consistently than the participants actually did.

Read as a list, these look like five separate bugs. Read as one, they look like a single pathology: shrinkage toward the mean. A model that has learned the population but not the person produces answers too close to one another (insufficient individuation), that inherit the population's average demographic pattern too faithfully (stereotyping), and that are more accurate precisely where the population's characteristics are most legible (representation bias). Hyper-rationality is the same shrinkage running the other way, toward a cleaner respondent than the respondent actually is. The one distortion that does not fit is ideological bias, and the exception is informative: the model is shrinking toward a *particular* population mean, one the training corpus has made legible. Nothing here says the twin is too small.

## The comparison that would actually settle it

Two features of the evaluation deserve more attention. The first is that the twin is compared against a base model *without* individual histories, and beats it only modestly. That answers a weak question — can a history help at all? The question a marketing decision needs is whether *this person's* history helps *for this person*. The sharper test swaps histories between people: give the model participant A's answers, ask it to predict participant B's response, and see how much of the twin's advantage survives. If most of it survives, what the twin has learned is the response distribution of surveys like this one — valuable, and not the same thing as a twin of a particular human being.

The second feature is the ceiling. Human test-retest accuracy is 81.72%, meaning roughly a fifth of the variance in these answers is people disagreeing with themselves. Any model scored against the original answers is partly scored against noise no model can remove, and the twin's ten-point gap includes whatever a more faithful simulator would also fail to close. This cuts both ways: the twin sits closer to the ceiling than the raw numbers suggest, and the ceiling is not the ceiling.

## A twin earns trust through contrasts, not averages

Which leaves a practical question, the one that matters for anything built downstream of this work. The defensible uses of a twin are all contrasts.

For a study about differences among customers, the useful question is how much accuracy is gained by handing the model the right customer's history rather than another's. For a study about responses to a policy, it is whether a simulated change in behavior corresponds to a change measured in a human experiment, and whether it holds for the groups the decision will affect. Beneath both sits recovery: does the twin reproduce the spread of human answers and their ordering across people, and whose answers does it get worst? A twin good on average has earned the right to appear in a comparison, nothing more.

Peng and colleagues are explicit that their benchmark exists so future models can show progress against a common set of outcomes. That is the right way to build the field, and why it will need to keep asking the contrast question rather than the accuracy question: a benchmark reporting a single accuracy number will be won by whichever model best reproduces the population, which is precisely the failure mode this paper documents.

*[The next post looks at the most ambitious version of this idea](/blogs/centaur-human-cognition/) — a model trained on 253.6 million tokens of human choices — and asks what a likelihood score can and cannot establish about how people decide.*

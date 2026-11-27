---
title: "Digital twins can be funhouse mirrors"
date: 2026-11-24
lang: en
translation_key: digital-twins-and-distortion
description: "Why a detailed profile does not guarantee a faithful model of a person."
---

Suppose a digital twin predicts that half the people in a survey will buy a product, and half really do. Would you trust it to tell you *which* people would buy? You could shuffle the predicted answers among respondents, keep the average exactly right, and give many people the wrong answer. That gap between getting a sample right and getting a person right is what drew me to two recent papers on digital twins.

## What a survey history gives the model

Toubia and colleagues’ Twin-2K-500 database follows 2,058 U.S. participants who completed four survey waves. Their records cover more than 500 questions on demographics, personality, cognition, and economic preferences, along with behavioral experiments and a pricing survey. The researchers made the records available in a format that preserves the questions each participant saw, the options they were given, and their answers. That lets researchers compare different ways of presenting the same history to a model and test them against the same held-out answers. [Twin-2K-500, *Marketing Science*](https://doi.org/10.1287/mksc.2025.0262)

In the database paper’s demonstration, the model was shown the participant’s answers from the first three waves, with 88 evaluation questions across 17 tasks held back. In wave four, people faced those tasks again under the same experimental conditions. Their repeat answers provided a benchmark for how consistently people answer the same questions. For a binary item, accuracy means an exact match. For a numerical item, a prediction earns partial credit according to how close it comes to the recorded answer relative to the range of possible answers. [Twin-2K-500, sections 3–5](https://doi.org/10.1287/mksc.2025.0262)

![Horizontal bar chart comparing digital-twin accuracy, human test-retest accuracy, and random guessing for 17 tasks. The chart marks averages of 71.72%, 81.72%, and 59.50%, respectively.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/digital-twins/twin-2k-500-task-accuracy-fig2.jpg){: style="width: 100%; max-width: 100%;"}

*Predictive Accuracy. Reproduced from Toubia et al. (2025), Fig. 2. Marketing Science. Copyright © 2025 The Author(s). <https://doi.org/10.1287/mksc.2025.0262>, used under a Creative Commons Attribution License: <https://creativecommons.org/licenses/by/4.0/>.*

Figure 2 reports **71.72%** average task accuracy for the text-persona twins, compared with **81.72%** for people answering the same questions again and **59.50%** for the uniform random benchmark shown in the figure. Each is scored against the original human answers. The average also hides a wide range of results. For pricing, for example, the twins gain substantially over random guessing while leaving a large gap to the human retest. [Twin-2K-500, Fig. 2](https://doi.org/10.1287/mksc.2025.0262)

## What happens when the questions change?

Peng and colleagues used the survey histories as inputs for a new set of experiments. Each twin had access to more than 500 prior answers from its human counterpart. The researchers then compared predictions with the people’s answers on 164 outcomes across 19 preregistered substudies, including attitudes toward hiring algorithms and intentions to share misinformation. The cumulative count was 13,506 human participants across substudies, drawn from 1,784 unique Twin-2K-500 participants who could appear in multiple substudies. [Digital Twins Are Funhouse Mirrors, *Science Advances*](https://doi.org/10.1126/sciadv.aeh8260)

![Diagram showing two uses of the same survey histories. Toubia and colleagues compared predictions and repeat human answers against held-out survey responses. Peng and colleagues compared twin predictions with human answers on new study outcomes.](https://raw.githubusercontent.com/zjy-levi/PicGOpictures/main/blog/digital-twins/digital-twins.svg){: style="width: 100%; max-width: 100%;"}

*Twin-2K-500 supplies the histories for two different evaluations. The demonstration scores answers on held-out tasks, and the later benchmark measures how well twins capture differences among people on new outcomes.*

The twins were only modestly more accurate than the base model without individual histories, and the average correlation between predicted and observed answers was about **0.20**. Correlation here measures how well predicted differences track actual differences across people. If people who express the most support for a policy tend to get the highest predicted support, the model can show a positive correlation even if it exaggerates everyone’s support. Conversely, assigning everyone the same prediction can capture the sample’s mean while offering no information about who supports the policy more strongly. [Peng et al., full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13537255/)

The authors’ exploratory analyses identified five recurring distortions. [Peng et al., full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13537255/)

- **Insufficient individuation.** Twins’ answers were less spread out than human answers. People who differed sharply could end up with similar predictions.
- **Stereotyping.** Predictions could exaggerate differences associated with demographic characteristics, even while smoothing over differences among people within those groups.
- **Representation bias.** Predictions tended to be more accurate for some groups, including participants with higher education or higher incomes.
- **Ideological bias.** Answers reflected recurring slants, including more favorable views of technology in some settings.
- **Hyper-rationality.** Twins could answer as if their counterparts knew more or reasoned more consistently than the participants actually did.

## What would persuade me to use a twin?

What stayed with me is how much of the work happens in choosing the comparison. For a study about differences among customers, I would start by asking how much predictive accuracy is gained by giving the model the *right* customer’s history. For a study about responses to a policy, I would want to know whether a simulated change in behavior corresponds to a change measured in a human experiment. Peng and colleagues give us reasons to test those uses before relying on them, and their public benchmark gives future models a common set of outcomes on which to show progress. [Peng et al., full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13537255/)

- On questions written after the histories were collected, does the twin beat the base model and a model given someone else’s history?
- How close does it get to people’s own test-retest agreement on comparable items?
- Does it recover the spread of answers and the ordering across people? Whose answers does it predict least accurately?
- When the decision depends on an intervention, do the predicted effects agree with a human experiment overall and for the groups the decision will affect?

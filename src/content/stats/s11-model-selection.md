---
number: 11
title: "Model selection and cross-validation"
summary: "More parameters always fit better; the question is whether they predict better."
minutes: 20
---

Add a parameter to any model and the fit to your training data improves. Always. That is arithmetic, not insight. Picture the one plot that governs this whole checkpoint: model complexity on the x-axis, error on the y-axis, two curves. Training error falls forever. Error on data the model never saw falls, bottoms out, then turns upward. Left of the turn you are missing structure; right of it you are memorizing noise. Every method below is a way of locating that turn.

## Held out means held all the way out

Cross-validation is the standard tool: split the data into $k$ folds, hold each out in turn, fit on the rest, average the held-out errors. Everyone knows the rule. Here is where everyone breaks it: **every step that looked at the data is part of the model.** Normalization constants, gene filtering, feature selection, hyperparameter tuning — if any of them saw the full dataset before the folds were cut, the held-out samples leaked into training. This is session 10's benchmark-leakage lesson, reappearing inside your own analysis.

Numbers. Simulate 50 samples labeled responder or non-responder by coin flip, with 5,000 expression features of pure noise — true accuracy is 50% by construction. Do it the common way: select the 100 genes most correlated with the label *using all 50 samples*, then run 5-fold cross-validation on a classifier over those 100 genes. Reported error: about 3%. The truth is 50%; the selection step memorized the noise before cross-validation ever started, and no fold could catch it. Move the selection *inside* each fold — reselect the 100 genes from that fold's training samples only — and the estimated error returns to roughly 50%. Same data, same classifier, a 47-point swing from where one line of code sits.

Hyperparameter tuning is also fitting, so it gets its own layer: nested cross-validation. The outer loop cuts folds whose held-out portion nothing may touch. Within each outer training set, an inner cross-validation picks the hyperparameters (regularization strength, tree depth, number of genes kept); you refit with the winners and score once on the outer fold. The number you report is the outer average — the error of your entire recipe, not of one lucky setting.

## Small mechanistic models: pay per parameter

A three-parameter ODE fit to twelve time points has no folds to spare. Use penalized likelihood instead: $\mathrm{AIC} = 2k - 2\ln L$, where $k$ is the parameter count and $\ln L$ the log-likelihood of the fit. In plain words: each parameter must buy enough likelihood to cover its fee, and lower AIC wins ($\mathrm{BIC}$ charges $k\ln n$ per parameter, harsher as sample size $n$ grows). Session 2's decay time course: a single exponential (2 parameters) gives $\ln L = -23.5$, so $\mathrm{AIC} = 51.0$; a sum of two exponentials (4 parameters) gives $\ln L = -22.3$, so $\mathrm{AIC} = 52.6$. The second exponential improved the fit — it always does — but not enough to pay for itself: $\mathrm{AIC}$ rose by 1.6. And since differences under about 2 are near-ties, the honest verdict is not "the wiggle is noise" but "the data give no reason to believe it" — parsimony keeps the single exponential.

## Mechanistic against learned

When today's session pits an ODE model against a learned one, three rules make the comparison mean something: identical train–test splits, identical metric, and a simple baseline — predict the mean, or the last observed value — reported in the same table. Session 10 showed perturbation predictors losing to exactly such baselines. If neither of your models beats it, the winner of their comparison is decoration.

**In your next experiment**, write your analysis as one function from raw training data to predictions — normalization, selection, tuning, all of it — and cross-validate that function, never its last step. Put the dumb baseline in every results table before anyone asks. If your model cannot beat the mean, you have learned something; if it beats the mean only when feature selection leaks, you have learned something worse.

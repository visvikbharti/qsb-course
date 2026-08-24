---
number: 12
title: "Reproducibility and preregistration"
summary: "Preregistering an analysis plan changes what you are allowed to claim — and what you notice."
minutes: 15
---

Nobody in this room plans to cheat, and that is not the threat. The threat is an honest analyst making a series of small, reasonable choices — each one nudged by having already seen the data. Gelman and Loken called this the garden of forking paths. You never run twenty analyses and report the best; you run one. But *which* one was decided after looking, and a different dataset would have steered you down a different, equally defensible path to a different p-value. No fraud anywhere, and the false-positive rate has quietly detached from 5%.

## Count your forks

Concrete case: your compound slows tumor growth in mice, 10 treated against 10 control. Before any test runs you must choose: endpoint at day 14 or day 21 (2 options); include or exclude the two control mice that died early (2); compare raw volumes, log volumes, or fold-change from baseline (3); t-test or Mann–Whitney (2). That is $2 \times 2 \times 3 \times 2 = 24$ pipelines, every one of them publishable. Simulate this with no drug effect at all and count how often at least one pipeline dips under $p < 0.05$: roughly 20% of null datasets, not 5%. (The pipelines are correlated; were they independent it would be $1 - 0.95^{24} \approx 0.71$.) In one such null dataset, log volume at day 21 with the deaths excluded gives $p = 0.03$ while raw volume at day 14 gives $p = 0.44$. The analyst who tried the log version because it "looked cleaner" and reported it did nothing that felt like p-hacking. That is exactly the point.

## The fix is a timestamp

Preregistration closes the garden. Before you look at the data, write down: the hypothesis, the primary outcome (one endpoint, one transformation), the exact test, and the exclusion rules. Timestamp it — a commit in your repository is enough. Now there is one path, so the p-value at the end of it means what it claims to mean.

This bans nothing. Slice the data every other way afterwards — but label those results **exploratory**. They generate hypotheses for the next experiment; they do not test this one. The label is the entire cost. And there is a second effect, subtler than the licensing one: once the primary analysis is fixed, you stop scanning your data for a result and start actually looking at it. Outliers, batch structure, and dead mice become things to understand rather than levers to pull.

## The computational floor

A preregistered claim you cannot rerun is still unverifiable. The floor: raw data kept read-only and untouched; a pinned environment (`numpy==1.26.4`, not "numpy"); every random seed fixed; one command that goes from raw data to every figure. If regenerating figure 3 requires a folder that exists only on your laptop, you do not have an analysis — you have a memory of one.

You have been practicing the statistical half all term. Every verification statement — what did you check, how, and what would have told you the answer was wrong — was a micro-preregistration: you committed to a falsification criterion before the result could argue back. The capstone makes it official. Before you touch your capstone data, write one paragraph — hypothesis, primary outcome, test, exclusions — and commit it. Then present whatever happens. In this room, a preregistered null beats a forked positive.

**In your next experiment**, write the analysis plan before the data exists and put it somewhere you cannot silently edit — a commit, an email to your PI, a page in your lab notebook. One paragraph is enough. When the data arrive, run that plan first and report it whatever it says; everything else you try goes in a section honestly titled "exploratory." Ten minutes of writing before the experiment buys you the right to believe your own result — and that is the only statistical power that compounds.

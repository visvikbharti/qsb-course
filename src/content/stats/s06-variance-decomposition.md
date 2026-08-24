---
number: 6
title: "Variance decomposition"
summary: "Naming where the variance comes from tells you what to fix and what n buys you."
minutes: 20
---

Your qPCR triplicates agree beautifully and your mice disagree wildly. Those are different variances, they live at different levels of your experiment, and only one of them responds to running more wells. Variance decomposition is the act of naming them separately — and it tells you, with arithmetic, where your next unit of effort should go.

## The layers add

Every number you measure is a stack of offsets: the true value you want, plus what this animal or batch adds (its genetics, its cage, which day it was processed), plus what this technical step adds (this RNA extraction), plus measurement noise (this well, this pipetting event). The offsets are independent, so their variances add:

$\sigma^2_{\mathrm{total}} = \sigma^2_{\mathrm{animal}} + \sigma^2_{\mathrm{extraction}} + \sigma^2_{\mathrm{well}}$

where each $\sigma^2$ is in your assay's units — here, squared Ct. A nested design measures each component: several mice, several extractions per mouse, several wells per extraction. Disagreement between wells of one extraction estimates $\sigma^2_{\mathrm{well}}$; between extractions of one mouse, $\sigma^2_{\mathrm{extraction}}$; between mice, $\sigma^2_{\mathrm{animal}}$.

## The worked example

You run a pilot: 4 mice, 2 extractions per mouse, 3 wells per extraction, target gene normalised to a housekeeper. The component estimates come back: $\sigma_{\mathrm{animal}} = 0.9$ Ct, $\sigma_{\mathrm{extraction}} = 0.3$ Ct, $\sigma_{\mathrm{well}} = 0.2$ Ct. Square them: $0.81 + 0.09 + 0.04 = 0.94$. The animal level owns $0.81/0.94 = 86\%$ of the variance. Wells own 4%.

Now the payoff. The variance of a group mean under this design is $\sigma^2_{\mathrm{animal}}/m + \sigma^2_{\mathrm{extraction}}/me + \sigma^2_{\mathrm{well}}/mew$ for $m$ mice, $e$ extractions each, $w$ wells each — every component divided only by the replicates *at or above its own level*. With $m=4, e=2, w=3$: $0.2025 + 0.0113 + 0.0017 = 0.2154$, a standard error of 0.46 Ct.

Triple the wells to $w=9$ — 48 extra reactions: $0.2143$. The SE moves from 0.464 to 0.463. Nothing. Double the mice to $m=8$ instead: $0.1077$, SE 0.33 Ct — a 29% cut. More mice beats more wells, not as a slogan but because 86% of the variance sits at a level only mice can average away. This is the same fact that drove the pseudoreplication checkpoint (session 2): wells from one mouse keep re-measuring that mouse's offset. Decomposition prices the offset.

## One number for the whole story

The intraclass correlation is the animal share you just computed: $\mathrm{ICC} = 0.81/0.94 = 0.86$. In plain words: how correlated two measurements from the same animal are, or equivalently, what fraction of everything you see is the animals differing from each other. ICC near 1 means replicate assays are nearly redundant — spend on animals. ICC near 0 means your assay is the problem — spend on technical replicates, or fix the protocol.

Session 6 itself performs this exact move one level down. Put two identical reporters in one cell: the variance the two reporters *share* is extrinsic noise (the cell's state — its ribosomes, its cell-cycle phase), and the variance where they *disagree* is intrinsic noise (stochastic births and deaths of individual molecules). Two reporters in one cell are two wells in one mouse. Same decomposition, different biology.

**In your next experiment**, run the small nested pilot before you scale anything: a few units at every level, estimate the components, and write the percentages down. Then put replicates where the variance is, not where replicates are cheap. If you cannot say what fraction of your variance is animal, you cannot say what another plate of triplicates will buy you — and usually it buys you nothing.

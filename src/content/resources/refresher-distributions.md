---
title: "Refresher: what a distribution is"
order: 3
summary: "Histograms, spread, and why the mean is one number about many cells."
---

This page is written for someone who last thought hard about a standard deviation in an undergraduate stats course, remembers mostly the discomfort, and would rather not admit it. That is the intended reader. You need five ideas, they all fit on one page, and none of them requires a formula.

## The histogram you would get

A distribution is not an abstraction. Take a culture of a million cells expressing GFP. Now imagine measuring the fluorescence of every single cell — all million, no sampling. Bin the values, count how many cells land in each bin, draw the bars. That histogram is the distribution of expression in that culture. It is a physical fact about the population, the same way an OD reading is a physical fact about the flask. Everything else on this page — mean, standard deviation, "log-normal" — is either a one-number summary of that histogram or a name for its shape.

## Three centers, and why they disagree on your data

The mean is the sum divided by the count. The median is the value the middle cell has. The mode is the peak of the histogram. On a symmetric hump they coincide, which is why introductory courses let you treat them as interchangeable. Biological data rarely cooperates. Protein copy numbers are right-skewed: many cells carrying modest amounts, a few carrying enormous amounts. Picture a protein where the histogram peaks near 400 copies per cell, the middle cell holds 600, and a thin tail of high expressers stretches past 5,000. The mean might land at 950 — a copy number that the peak of the population never touches. Nothing is wrong with the arithmetic. The mean is one number about many cells: it tells you what a bulk lysate divided by cell count would report, and that is all it tells you. Ask what a typical cell is doing and the median answers better; ask what the most common state is and the mode does.

## Spread: the standard deviation

The standard deviation is the typical distance of a cell from the mean. If the mean is 600 copies and the standard deviation is 300, then a randomly picked cell usually sits a few hundred copies away from 600, in one direction or the other. It carries the same units as the measurement — copies, molecules, arbitrary fluorescence units — so you can read it directly against the mean. Two populations with the same mean and standard deviations of 30 versus 300 are biologically different populations, and the mean alone will never tell you that.

## Your fifty cells are a sketch, not the picture

You never measure every cell. You measure fifty, or five hundred, and compute a sample mean and a sample standard deviation. These are estimates. Draw fifty cells from the same culture twice and you get two histograms that disagree with each other and with the true distribution — not because you pipetted badly, but because fifty draws from a million cells cannot pin down the whole shape. More cells sharpen the sketch; no number of cells turns it into the thing itself. This gap between the distribution and your sample of it is where error bars, standard errors, and most of this course's statistics spine live. For now, hold onto the distinction: the distribution is what the population has, the sample is what you got.

## The normal distribution is a shape, not a law

The bell curve is common because it appears whenever many small independent effects add up, and it is the default assumption in most software. It is not universal, and biological data violates it constantly. Counts of rare events — mRNA molecules per cell, colonies per plate, photons per pixel — follow Poisson-like distributions: discrete, never below zero, with a spread tied to the mean. Expression levels, where effects multiply rather than add, are often log-normal: a long right tail on a linear axis, a clean symmetric hump once you take logarithms. The working habit is cheap: when a histogram sprawls to the right, plot the log of the values and look again. If the log looks normal, your data is log-normal, and the median — not the mean — is the honest center to report.

Session 6 is built directly on this page: gene expression measured cell by cell, where the population mean and the per-cell distribution are different objects, and the biologically interesting question is almost always about the distribution.

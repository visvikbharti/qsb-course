---
title: "Refresher: what a derivative means"
order: 2
summary: "Rates of change, read physically — for people who have not used calculus in years."
---

If you have not touched calculus in five years and feel slightly embarrassed about that, this page is for you, and the embarrassment is misplaced: most working biologists are in the same position, they just don't say so. Nothing on this page requires solving anything. There are no limits, no rules of differentiation, no exercises. You will read curves the way you already read gels — by looking — and attach the right words to what you see.

## A derivative is a rate

Write $dX/dt$ and read it as one phrase: **how fast X is changing right now**. That is the entire content of the notation. If X is a protein concentration in nM and t is time in hours, then dX/dt has units of nM per hour. It is a speed — not the speedometer of a car but the same kind of quantity, and the units always tell you so: whatever X is measured in, per unit time.

Two things follow immediately, and they do most of the work in this course.

First, dX/dt says nothing about how much X you have. A culture at OD 2.0 can be growing slowly; a culture at OD 0.05 can be growing fast. The amount and the rate are separate measurements, and confusing them is the single most common way to misread a dynamics figure.

Second, dX/dt has a sign. Positive means X is rising right now, negative means falling, zero means holding still. That is all the sign means, and it is worth saying because "the derivative is negative" sounds technical and "the protein level is dropping" does not — they are the same sentence.

## The derivative is the slope

Plot X against time. Pick a moment. Lay a ruler along the curve at that point, tilted to match the curve's direction. The tilt of the ruler — rise over run, in nM per hour — is dX/dt at that moment. Steep curve, big rate. Shallow curve, small rate. Curve going downhill, negative rate.

Notice that the slope changes as you slide along the curve. That is why we say "right now": a single curve has a different derivative at every point, and reading how the slope changes along the curve is reading the biology. A curve that starts steep and flattens is a process that is running out of something — substrate, ribosomes, free promoter. A curve that starts shallow and steepens is a process feeding itself.

## Steady state is where the slope is zero

When people say a system is at steady state, they mean exactly this: dX/dt = 0. The curve has gone flat. Synthesis has not stopped and degradation has not stopped — they are balancing, the way a bathtub with the tap open and the drain open holds a constant level. On a plot, you find steady state by eye: it is the plateau, the stretch where the ruler lies horizontal. Half of this course is asking where a system's plateaus are and what happens when you push it off one.

## Half-life, read off a curve

For anything that decays — an mRNA after transcription stops, a fluorescent protein after washout — the half-life is the time for the curve to fall from any level to half that level. Read it directly: find where the curve crosses 100 units, find where it crosses 50, and the time between those crossings is the half-life. For simple exponential decay it does not matter where you start; 80 to 40 takes just as long as 100 to 50. If it does matter — if the second halving takes visibly longer than the first — the decay is not simple exponential, and you have learned something real without writing a single equation.

## Three places you already use this

**Induction slope.** You add IPTG at t = 0 and follow GFP. In the first hour the curve climbs at, say, 200 fluorescence units per hour. That initial slope is dX/dt right after induction, and it is your cleanest read on the synthesis rate — early on, degradation and dilution have had no time to act, so the slope is close to pure production. Later the curve bends toward a plateau as removal catches up. Same curve, and the slope at each point reports a different balance of processes.

**The steepest part of a growth curve.** A bacterial growth curve is shallow in lag, steepest in mid-exponential phase, flat in stationary. When you pick mid-log cells for an experiment, you are choosing the region where dN/dt per cell is at its maximum and roughly constant. You have been selecting cells by their derivative for years; now you have the word for it.

**Dose-response slope as sensitivity.** A dose-response curve plots output against input — repressor concentration in, promoter activity out. Its slope at a given dose answers: if the input shifts a little, how much does the output move? Steep slope means a sensitive, switch-like response; shallow slope means a sluggish one. When session 3 talks about ultrasensitivity, it is talking about this slope and nothing more exotic.

## What to carry forward

A derivative is a rate; its units are X per time; on a plot it is the slope of the ruler laid along the curve; steady state is where that slope is zero; and half-life is a horizontal distance you can read with your eyes. Every model in this course is built from statements of the form "the rate of change of X equals production minus removal." You can now read every one of them as a sentence about a curve.

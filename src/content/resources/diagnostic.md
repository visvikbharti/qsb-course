---
title: "Session 0 diagnostic"
order: 5
summary: "Ten questions, self-scored, ungraded — calibration for the instructor and for you."
---

Ten questions. Take twenty minutes, work them on paper, and check each answer as you go — every question has its answer directly below it, folded away until you click. Nobody collects this. Nobody sees your score but you. The point is calibration: the answers tell you which refresher pages on this site to read before session 1, and the score distribution tells the instructor how much math the course can assume. Do the Python questions without running the code — reading code you did not write is the skill being tested.

## Reading a semi-log plot

**Question 1.** You add a transcription inhibitor at t = 0 and measure mRNA abundance every ten minutes. On linear axes the data trace a downward curve. On a log y-axis (a semi-log plot) the same data fall on a straight line. What does the straight line tell you?

- **A.** The mRNA is removed at a constant amount per minute
- **B.** A constant fraction of the remaining mRNA is removed per minute
- **C.** Degradation slowed down and then stopped
- **D.** The log transformation distorted the data

<details>
<summary>Answer</summary>

**B.** A straight line on a semi-log plot means the logarithm of abundance falls by the same step in every ten-minute interval, and an equal step in log is an equal *fold change*: each interval removes the same fraction of what is left, not the same amount. That is the definition of exponential decay. Option A describes a process that removes, say, 50 molecules per minute whether 1000 or 100 remain — that gives a straight line on *linear* axes and a curve on the semi-log plot. This one plot choice separates the two mechanisms at a glance, which is why the course uses semi-log axes constantly.

</details>

**Question 2.** Two transcripts on the same shutoff experiment, same semi-log plot. Both fall on straight lines. Transcript A starts higher on the y-axis; transcript B's line slopes downward more steeply. Which statement is right?

- **A.** A has the shorter half-life, because it starts higher
- **B.** B is less stable than A only if the two lines cross
- **C.** B has the shorter half-life; where a line starts says nothing about stability
- **D.** Half-lives cannot be compared on a semi-log plot

<details>
<summary>Answer</summary>

**C.** On a semi-log plot the slope of the line *is* the decay rate: steeper slope, faster decay, shorter half-life. The starting height is the abundance at t = 0 — how much transcript the cell had when you stopped transcription — and that is set by synthesis, not by stability. A highly expressed transcript can be flimsy and a rare one can be rock solid. Reading slope and intercept as two separate facts about the biology is exactly what the plot is for, which is why D is backwards: the semi-log plot is the *easiest* place to compare half-lives, because a half-life is a slope you can put a ruler on.

</details>

## Rate constants

**Question 3.** A protein's degradation rate constant is 0.14 per hour (units: h⁻¹). The best reading of this number is:

- **A.** About 14% of whatever protein is currently present is removed each hour
- **B.** 0.14 nM of protein is removed each hour, no matter how much there is
- **C.** Each protein molecule survives exactly 0.14 hours
- **D.** 14 molecules are degraded per hour in each cell

<details>
<summary>Answer</summary>

**A.** The units carry the meaning. "Per hour" with nothing else attached is a fractional rate: multiply it by the current amount and you get the removal flux. So a pool of 1000 molecules loses roughly 140 in the next hour; a pool of 100 loses roughly 14. Option B describes zero-order removal, and its units would have to be nM per hour — concentration per time, not per time alone. Nothing about the molecule's fate is "exact" either: 0.14 h⁻¹ sets a half-life of ln 2 / 0.14, about 5 hours, and individual molecules die at random around that. If you got this from the units alone, good — that habit does half the algebra in this course for you.

</details>

**Question 4.** The workhorse equation of this course is $dX/dt = \beta - \alpha X$, where $X$ is a protein concentration in nM and $t$ is time in hours. What are the units of $\beta$ and $\alpha$?

- **A.** Both are nM per hour
- **B.** $\beta$ is dimensionless, $\alpha$ is in nM
- **C.** $\beta$ is in nM, $\alpha$ is in nM per hour
- **D.** $\beta$ is in nM per hour, $\alpha$ is in per hour (h⁻¹)

<details>
<summary>Answer</summary>

**D.** Every term in an equation must carry the same units, and the left side is nM per hour — a concentration changing over time. So the production term β, standing alone, must itself be nM per hour: a synthesis rate. The removal term αX must also come out to nM per hour, and since X supplies the nM, α must be per hour — a fractional degradation rate, the same kind of number as in question 3. Unit-checking like this is not bookkeeping; it is the fastest error detector you own, and the course will lean on it every time a new equation appears.

</details>

## Standard error versus standard deviation

**Question 5.** You image GFP in 50 cells from a culture: mean 400 units, standard deviation 80 units. You then image 5,000 cells from the same culture. What do you expect?

- **A.** The standard deviation shrinks about 10-fold
- **B.** The standard deviation stays near 80; the standard error of the mean shrinks about 10-fold
- **C.** Both stay exactly the same
- **D.** The mean becomes exactly 400

<details>
<summary>Answer</summary>

**B.** The standard deviation measures cell-to-cell spread, and that spread is a property of the culture, not of your sample size — cells do not become more alike because you imaged more of them. More cells give you a better *estimate* of the SD, near 80 either way. What shrinks is the standard error of the mean, SD/√n: with 100 times the cells, √100 = 10, so your uncertainty about the population mean drops 10-fold. Confusing these two is the single most common statistics error in biology figures, which is why it gets two questions here and a checkpoint in the course.

</details>

**Question 6.** A figure legend reads "error bars show mean ± SEM, n = 3 mice." What do those bars represent?

- **A.** The range containing about 95% of individual measurements
- **B.** The measurement precision of the plate reader
- **C.** The uncertainty in the estimate of the mean
- **D.** Mouse-to-mouse spread — the same thing as the standard deviation

<details>
<summary>Answer</summary>

**C.** SEM is SD/√n: it answers "how far is my sample mean likely to sit from the true mean," not "how much do mice differ from each other." At n = 3 the two answers diverge dramatically — divide the SD by √3 and the bars shrink to about 58% of the mouse-to-mouse spread, so SEM bars can look reassuringly tight while the three mice disagree wildly. Neither bar is wrong; they answer different questions. The reflex to build is: read the legend before reading the bars, and when n is small, ask to see the points.

</details>

## Exponential versus linear

**Question 7.** A transcript has a 30-minute half-life. Transcription shuts off at t = 0. How much of the transcript remains after 2 hours?

- **A.** About 1/4
- **B.** About 1/16
- **C.** About 1/8
- **D.** Essentially none — well under 1%

<details>
<summary>Answer</summary>

**B.** Two hours is four half-lives. Halve four times: 1 → 1/2 → 1/4 → 1/8 → 1/16, so about 6% remains. The wrong answers are each a specific slip worth noticing in yourself: 1/4 comes from counting the two hours instead of the four half-lives, 1/8 is an off-by-one in the halvings, and "essentially none" is intuition overshooting — exponential decay is fast but it is not instant, and 6% of a highly expressed transcript is still a lot of molecules. Counting in half-lives instead of clock time is the entire trick, and it works for protein washout, drug clearance, and radioactive decay identically.

</details>

**Question 8.** A bacterial culture doubles every 40 minutes and is at OD 0.05 now. When does it reach OD 0.8?

- **A.** In about 2 hours 40 minutes
- **B.** In about 10 hours
- **C.** In about 1 hour 20 minutes
- **D.** It cannot be predicted without the growth rate in OD units per hour

<details>
<summary>Answer</summary>

**A.** From 0.05 to 0.8 is a 16-fold increase, and 16 is four doublings: 4 × 40 minutes = 160 minutes. Answer B is the linear trap made precise: right now the culture gains about 0.05 OD per 40 minutes, and extrapolating that fixed rate across the remaining 0.75 OD gives 10 hours — wrong, because the rate itself doubles with the culture. Answer D has it backwards: for exponential growth the doubling time *is* the rate, and no "OD per hour" number is needed or even meaningful, since it changes every minute. If you picked A by counting doublings on your fingers, that is the exact skill the course builds on.

</details>

## Python

**Question 9.** Read this snippet — do not run it. What does it print?

```python
import numpy as np
x = np.array([1, 2, 3, 4])
y = x * 2
y[0] = 100
print(y.sum())
```

- **A.** 20
- **B.** 218
- **C.** 120
- **D.** 118

<details>
<summary>Answer</summary>

**D.** With a numpy array, `x * 2` multiplies elementwise: `y` becomes `[2, 4, 6, 8]`. (With a plain Python list, `* 2` would have *repeated* the list instead — that difference bites people weekly.) Then `y[0] = 100` gives `[100, 4, 6, 8]`, and the sum is 118. Note what did *not* happen: `x` is untouched, because `x * 2` built a new array rather than modifying the old one. Answer A, 20, is the sum before the assignment — the answer you get if your eye skips line 4. Reading five lines and tracking what each name holds is most of what "Python literacy" means in this course.

</details>

**Question 10.** A colleague wrote this to collect plate-reader measurements at five timepoints. Something is wrong with it. What?

```python
timepoints = [0, 15, 30, 45, 60]      # minutes after induction
od = []
for i in range(len(timepoints) - 1):
    od.append(read_plate(timepoints[i]))
```

- **A.** It reads the 0-minute timepoint twice
- **B.** It crashes with an IndexError on the last pass
- **C.** It never reads the 60-minute timepoint
- **D.** Nothing — the code visits all five timepoints

<details>
<summary>Answer</summary>

**C.** `len(timepoints) - 1` is 4, so `range(4)` yields i = 0, 1, 2, 3 — the code reads the 0-, 15-, 30-, and 45-minute samples and stops. Index 4, the 60-minute timepoint, is never touched. The `- 1` is a habit carried over from loops that compare consecutive elements (where `timepoints[i + 1]` would otherwise run off the end); here it quietly amputates the last measurement. The dangerous part is the silence: no error, no warning, a plausible-looking dataset with one point missing. Off-by-one errors that fail loudly are a nuisance; the ones that fail silently are the ones this course teaches you to hunt.

</details>

## What your score means

Any score is fine. Read that sentence literally: the diagnostic is not a gate, and no score keeps you out of the course. What it decides is the math floor — how much calculus and coding the sessions assume. The course as planned assumes almost none and teaches by simulation and phase portrait throughout; if most of the cohort scores high, sessions 4 and 7 go deeper and the course gets better, and if not, nothing breaks. That decision waits for your scores, which is the only reason this page exists.

Count your score into a band:

- **0–4.** The course is built for you as much as anyone. Before session 1, read the two refresher pages on this site — the derivative page if questions 3, 4, 7, or 8 went wrong, the distributions page if 5 or 6 did. Each is a short read written for someone who has not used this material in years.
- **5–7.** Typical. Skim whichever refresher matches the questions you missed and arrive at session 1 as you are.
- **8–10.** The floor question is about people like you: enough high scores and the dynamics sessions go deeper. Nothing to prepare.

In session 1 the instructor will ask for scores by a show of hands per band — hands up for 0–4, then 5–7, then 8–10. No forms, no accounts, no names attached to numbers. Three counts on a whiteboard is the entire data pipeline, and it is all the calibration the course needs.

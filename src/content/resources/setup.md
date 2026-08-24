---
title: "Environment setup"
order: 1
summary: "One tested environment so nobody loses a week to installation."
---

You need Python with numpy, scipy, matplotlib, pandas, and a notebook runner. That is the whole stack for all twelve sessions. Set it up once, before session 1, using the tested environment file below — then forget about it.

## 1. Install Miniconda or Miniforge

Download and run the installer for [Miniconda](https://www.anaconda.com/download/success) or [Miniforge](https://github.com/conda-forge/miniforge) — either works, pick one, accept the defaults. Miniforge is the better choice if you are unsure: it is smaller and pulls packages from conda-forge, the same channel our environment file uses.

## 2. Create the course environment

Download [environment.yml](/environment.yml), open a terminal in the folder where it landed, and run:

```bash
conda env create -f environment.yml && conda activate qsb
```

That creates an environment named `qsb` with Python 3.11 and every package the course uses, at versions tested together. Run `conda activate qsb` again in any new terminal before starting `jupyter lab`.

If you already have Python and prefer pip, [requirements.txt](/requirements.txt) lists the same packages — install them into a Python 3.11 virtual environment.

## 3. No-install path: Colab

Every course notebook opens in [Google Colab](https://colab.research.google.com/) with one click from its session page. Colab already has every package we use. If installation fights you, or your laptop is locked down by IT, skip local setup entirely — nothing in this course requires it.

## 4. Smoke test

Open a notebook (`jupyter lab`, or Colab) and run this cell:

```python
import numpy as np, scipy, matplotlib, matplotlib.pyplot as plt, pandas as pd
print("numpy", np.__version__, "| scipy", scipy.__version__, "| matplotlib", matplotlib.__version__, "| pandas", pd.__version__)
t = np.linspace(0, 4 * np.pi, 200)
plt.plot(t, np.sin(t))
plt.show()
```

Four version numbers and a sine curve means you are done. An error or a missing plot means you are not — see below.

## 5. If it does not work

Do not spend an evening on it. Bring your laptop 20 minutes before session 1 and we will fix it together — that buffer exists exactly for this. Until then, Colab keeps you fully unblocked.

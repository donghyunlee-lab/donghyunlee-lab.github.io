---
layout: post
title: Hard-Constrained Hybrid Chlorophyll-a Forecasting published in Ecological Informatics (JCR Top 4.1%)
date: 2026-12-18 09:00:00
inline: false
category: Paper
---

Our paper, **"Hard constraints make an accurate hybrid chlorophyll-a forecast interpretable: A process equation with an xLSTM correction,"** has been published in **Ecological Informatics (Elsevier, JCR Top 4.1%)**, Vol. 101, 104185.

This is a single-authored paper by **Prof. Donghyun Lee**, supported by the IITP Physics-AI Hybrid Disaster Response Technology project (`RS-2026-25522834`).

---

### Why this matters

Deep networks can forecast harmful algal blooms accurately, yet their forecasts rarely read as physical processes, and standard physics-informed networks add an equation only to the training loss. When water-management agencies decide whether to act on a forecast, being able to inspect each physical contribution matters as much as raw accuracy.

### What we did

We placed a process equation directly inside the forecast itself:

- **Process core**: a five-constant process equation in ln Chl-a starts from the last measured value and returns toward each station's seasonal baseline at a temperature-dependent rate, with flushing by rain. Sigmoid hard constraints keep all five station constants inside physical intervals.
- **Neural correction**: a cross-basin pre-trained extended LSTM (xLSTM) network adds a bounded daily correction.
- **Evaluation**: tested 1–14 days ahead across **27 monitoring stations** in South Korea's four major river basins against **21 other single models**.

### Key findings

- With three-year (36-month) records, the hybrid model matched the best single models (**median R² = 0.406 over 3–14 days**), and none improved on it.
- Every forecast splits into exact additive process terms: at 7 days, **85%** of the forecast change is the return toward the station baseline, with a half-life of about **10 days at 20 °C** (**14 days** in reservoirs, **9 days** at river stations).
- Without hard constraints, accuracy stayed similar, but constants exited physical ranges at **20 of 27 stations**, rain raised the forecast at **12 of them**, and the network worked against the process terms.
- With one-year (12-month) records, networks pre-trained on other basins were more accurate.

---

**Citation**: Lee, D. (2026). Hard constraints make an accurate hybrid chlorophyll-a forecast interpretable: A process equation with an xLSTM correction. _Ecological Informatics_, 101, 104185.

- [Publisher Link (DOI)](https://doi.org/10.1016/j.ecoinf.2026.104185)
- [Code & Reproducibility Repository (GitHub)](https://github.com/donghyunlee-lab/chla-hybrid-forecast)
- [Archived Forecasts & Models (Zenodo)](https://doi.org/10.5281/zenodo.24470518)

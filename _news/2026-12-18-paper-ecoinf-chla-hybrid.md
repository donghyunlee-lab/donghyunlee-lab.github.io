---
layout: post
title: Hard-Constrained Hybrid Chlorophyll-a Forecasting published in Ecological Informatics (JCR Top 4.1%)
date: 2026-12-18 09:00:00
inline: false
category: Paper
---

Our paper, "Hard constraints make an accurate hybrid chlorophyll-a forecast interpretable: A process equation with an xLSTM correction," has been published in **Ecological Informatics** (Elsevier, JCR Top 4.1%), Vol. 101, 104185. This single-authored paper by **Prof. Donghyun Lee** was supported by the IITP Physics-AI Hybrid Disaster Response Technology project (`RS-2026-25522834`).

Rather than putting physical equations only in the training loss, the paper builds a chlorophyll-a process equation into the forecast and adds a bounded daily correction from a pre-trained xLSTM. Hard constraints keep the process parameters within physical ranges. In 1–14 day forecasts across 27 stations in South Korea's four major river basins, it matched the best of 21 single-model baselines on three-year records (median R² = 0.406 over 3–14 days) while showing how much each physical process contributes. Without hard constraints, accuracy stayed similar, but parameters fell outside physical ranges at 20 of the 27 stations.

---

**Citation**: Lee, D. (2026). Hard constraints make an accurate hybrid chlorophyll-a forecast interpretable: A process equation with an xLSTM correction. _Ecological Informatics_, 101, 104185.

- [Publisher Link (DOI)](https://doi.org/10.1016/j.ecoinf.2026.104185)
- [Code (GitHub)](https://github.com/donghyunlee-lab/chla-hybrid-forecast)
- [Archived Forecasts & Models (Zenodo)](https://doi.org/10.5281/zenodo.24470518)

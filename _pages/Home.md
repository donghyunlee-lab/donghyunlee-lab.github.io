---
layout: about
title: Home
permalink: /
subtitle: <b>Trustworthy AI for High-Stakes Forecasting and Simulation</b><br>Social Science & AI at HUFS · Seoul, South Korea
selected_papers: false
join_us: true
social: true
announcements:
  enabled: true
  scrollable: false
  limit: 5
---

<div class="home-hero">
  <div class="home-intro">
    <p class="lead mission">We help people and institutions trust AI forecasts and simulated respondents exactly as much as they deserve.</p>
    <p class="mb-0">Founded in 2017 at Hankuk University of Foreign Studies (HUFS) in Seoul, the <strong>Donghyun Lee AI Group</strong> studies AI that forecasts algal blooms and disease outbreaks and language models that answer surveys in place of people — where users often cannot tell which outputs to trust.</p>
  </div>
  <div class="home-portrait">
    {% include figure.liquid loading="eager" path="assets/img/portrait.jpg" class="img-fluid rounded" alt="Donghyun Lee" cache_bust=true %}
  </div>
  <ol class="pillars" role="list">
    <li>
      <span class="pillar-num" aria-hidden="true">1</span>
      <div>
        <h2 class="pillar-name">Reliability</h2> <span class="pillar-sub">Check forecasts against real outcomes</span>
        <p>We test models on new places and years, and find when to hold back — in <a href="{{ '/research/algal-bloom/' | relative_url }}">algal bloom</a> and <a href="{{ '/research/disaster-response/' | relative_url }}">disaster forecasting</a>.</p>
      </div>
    </li>
    <li>
      <span class="pillar-num" aria-hidden="true">2</span>
      <div>
        <h2 class="pillar-name">Trust</h2> <span class="pillar-sub">How people and agencies respond</span>
        <p>An algal bloom warning helps only if the water plant acts on it — we build <a href="{{ '/research/' | relative_url }}#code">audit benchmarks</a> for human and agency decisions.</p>
      </div>
    </li>
    <li>
      <span class="pillar-num" aria-hidden="true">3</span>
      <div>
        <h2 class="pillar-name">Calibration</h2> <span class="pillar-sub">Trust should match performance</span>
        <p>Our live dashboard <a href="https://hpai.kr">hpai.kr</a> communicates forecast uncertainty for <a href="{{ '/research/wild-bird-avian-influenza/' | relative_url }}">avian influenza</a>.</p>
      </div>
    </li>
  </ol>
  <nav class="home-cta" aria-label="Primary actions">
    <a class="home-cta-primary" href="{{ '/research/' | relative_url }}">Explore Research <span class="cta-arrow" aria-hidden="true">→</span></a>
    <span class="home-cta-links">
      <a class="home-cta-link" href="{{ '/publications/' | relative_url }}">Publications <span class="cta-arrow" aria-hidden="true">→</span></a>
      <a class="home-cta-link home-cta-link--down" href="#join-us">Join Us <span class="cta-arrow" aria-hidden="true">↓</span></a>
    </span>
  </nav>
</div>

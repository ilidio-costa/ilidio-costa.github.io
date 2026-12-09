---
layout: splash
title: "HyProSim: Hybrid Rocket Engine Simulator"
permalink: /pages/project-hyprosim/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">Project &nbsp;/&nbsp; Porto Space Team &nbsp;/&nbsp; Python</p>

# HyProSim

<p class="case__lead">A Python simulator for hybrid rocket engines, built to cut the cost and risk of hot-fire testing.</p>

<div class="stats">
  <div><strong>Best Poster</strong><span>1st Space Education Summit</span></div>
  <div><strong>3</strong><span>modules: tank, injector, chamber</span></div>
  <div><strong>N<sub>2</sub>O</strong><span>oxidiser physics</span></div>
  <div><strong>Python</strong><span>RocketCEA, CoolProp</span></div>
</div>

<img class="case__photo" src="/assets/images/advisor/advisor-hyprosim.png" alt="HyProSim" loading="lazy">
<p class="case__note">Authors: Ilídio Costa, Rafael Lino and Pedro Gameiro. Now managed by Rafael Lino. Born from <a href="/pages/project-invictus/">INVICTUS</a>, the team's first hybrid rocket.</p>

## Why a simulator

<ul class="chips">
  <li><b>Cost:</b> every hot-fire test burns hardware and budget</li>
  <li><b>Risk:</b> hybrid engines with nitrous oxide are hard to test safely</li>
  <li><b>Learning:</b> static-test data was only useful if it could be explained and reused</li>
</ul>

## Approach

<ol class="steps">
  <li><span class="label">01</span><h3>Modular design</h3><p>Separate Tank, Injector and Chamber models.</p></li>
  <li><span class="label">02</span><h3>Tank</h3><p>N<sub>2</sub>O tank physics, self- and externally pressurised.</p></li>
  <li><span class="label">03</span><h3>Injector</h3><p>HEM and NHNE flow models.</p></li>
  <li><span class="label">04</span><h3>Chamber</h3><p>Coupled with fuel regression and combustion via RocketCEA and CoolProp.</p></li>
  <li><span class="label">05</span><h3>Validate</h3><p>Compared against real hot-fire data.</p></li>
</ol>

## Result

The framework is described in a paper for the 5th Symposium on Space Educational Activities (Munich, April 2026, <a href="https://doi.org/10.14459/2026md1857588">DOI</a>): three libraries (HyProp, HyThermo, HyLosses) for thermodynamic properties, Gibbs-minimisation chamber equilibrium and feed-line pressure losses.


In 2024 the team became the first Portuguese student team to produce and validate a hybrid engine and compete in EuRoC with one. HyProSim won **Best Poster** at the 1st Space Education Summit in Porto.

<a href="/assets/pdfs/1stSpaceEducationSummit.pdf"><img class="case__photo" style="max-width:34rem;margin-left:auto;margin-right:auto" src="/assets/images/hyprosim-poster.webp" alt="HyProSim poster, Best Poster at the 1st Space Education Summit" loading="lazy"></a>
<p class="case__note">The award-winning poster. Tap to open the PDF.</p>

<p class="case__links"><a class="btn-solid" href="/assets/pdfs/papers/hyprosim-lino-costa-gameiro-ssea2026.pdf">Paper (PDF)</a> <a class="btn-line" href="/assets/pdfs/hyprosim_intro.pdf">Introduction (PDF)</a> <a class="btn-line" href="/assets/pdfs/1stSpaceEducationSummit.pdf">Poster (PDF)</a> <a class="btn-line" href="/projects/">All projects</a></p>

</div>

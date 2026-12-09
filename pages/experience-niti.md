---
layout: splash
title: "Parameter Optimisation for Laser Powder Bed Fusion of NiTi"
permalink: /pages/experience-niti/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">Master's thesis &nbsp;/&nbsp; FEUP &amp; CATEC &nbsp;/&nbsp; Feb &ndash; Oct 2025</p>

# Parameter Optimisation for L-PBF of NiTi

<p class="case__lead">Finding the laser settings that print the shape-memory alloy NiTi almost fully dense, and checking what that does to its composition and microstructure.</p>

<div class="stats">
  <div><strong>&gt;99.9%</strong><span>relative density reached</span></div>
  <div><strong>18 / 20</strong><span>final thesis grade</span></div>
  <div><strong>L-PBF</strong><span>laser powder bed fusion</span></div>
  <div><strong>NiTi</strong><span>shape-memory alloy</span></div>
</div>

<img class="case__photo" src="/assets/images/niti/presenting.jpg" alt="Ilídio Costa defending the dissertation" loading="lazy">

<p class="case__note">A collaboration between FEUP and <a href="https://www.catec.aero/">CATEC</a>, Spain's aerospace technology centre. Supervised by <a href="https://orcid.org/0000-0002-5295-5648">Prof. Elsa W. Sequeiros</a> and co-supervised by <a href="https://orcid.org/0000-0002-9327-9092">Prof. Jorge Lino</a>. The detailed results are protected and cannot be fully shared.</p>

## Presented at the EPMA Summer School

The thesis was later presented as "Case Study 1 | NiTi by PBF-LB" at the EPMA Summer School, with co-authors Jorge Lino, Mario Escudero Rodríguez, Álvaro Castro, Álvaro Montes and Elsa W. Sequeiros.

<figure>
  <img class="case__photo case__photo--sm" src="/assets/images/niti/summer-school.webp" alt="Title slide of the thesis presentation at the EPMA Summer School: Case Study 1, NiTi by PBF-LB" loading="lazy">
  <figcaption>Opening slide at the EPMA Summer School.</figcaption>
</figure>

## Why NiTi, and why it is hard

NiTi can recover its shape and flex like a spring (superelasticity). That makes it valuable for aerospace actuators and morphing structures, and for stents and patient-specific implants. L-PBF can print its complex shapes, but the process brings three problems:

<ul class="chips">
  <li><b>Composition:</b> nickel evaporates under the laser, shifting transformation temperatures</li>
  <li><b>Defects:</b> pores and cracks that cause fatigue failure</li>
  <li><b>Phases:</b> non-equilibrium cooling makes the as-built phase hard to control</li>
</ul>

## Approach

<ol class="steps">
  <li><span class="label">01</span><h3>Powder</h3><p>SEM and EDS, particle-size statistics with a Python pipeline, internal porosity by optical microscopy.</p></li>
  <li><span class="label">02</span><h3>Design of experiments</h3><p>Taguchi orthogonal arrays over laser power and scan speed.</p></li>
  <li><span class="label">03</span><h3>Print and measure</h3><p>Density by Archimedes and image analysis, then response-surface models of porosity.</p></li>
  <li><span class="label">04</span><h3>Microstructure</h3><p>Optical and SEM imaging, EBSD texture, XRD phases, XRF and EDS composition.</p></li>
  <li><span class="label">05</span><h3>Heat treatment</h3><p>Solution treatment under inert gas, then re-examination of precipitates.</p></li>
</ol>

<p>Related code: the <a href="/pages/project-rietveld-niti/">NiTi XRD Rietveld refinement pipeline</a>; particle-size analysis code: <a href="https://github.com/ilidio-costa/Particle_Size_Distribution_00">Particle_Size_Distribution_00</a> on GitHub.</p>

## Result

Optimised parameters produced NiTi parts with **relative density above 99.9%**. Removing porosity removes the usual starting point for fatigue failure, which is what makes additively manufactured NiTi credible for aerospace actuators and for implants and stents.

<p class="case__links"><a class="btn-line" href="/resume/">Back to resume</a> <a class="btn-line" href="/projects/">All projects</a></p>

</div>

---
layout: splash
title: "Hard Anodisation of Al 6082-T6 for a Rocket Combustion Chamber"
permalink: /pages/project-anodisation-sim/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">University project &nbsp;/&nbsp; FEUP &nbsp;/&nbsp; Experiment and simulation</p>

# Hard anodisation of Al 6082-T6

<p class="case__lead">Can a hard anodised coating protect the aluminium combustion chamber of a hybrid rocket engine from corrosion by combustion residues? We grew coatings for four times in the lab and modelled their growth in Python.</p>

<div class="stats">
  <div><strong>~85 &micro;m</strong><span>coating after 300 min</span></div>
  <div><strong>R&sup2; 0.9855</strong><span>thickness vs log time fit</span></div>
  <div><strong>2 A/dm&sup2;</strong><span>current density</span></div>
  <div><strong>0 &deg;C</strong><span>10% H<sub>2</sub>SO<sub>4</sub> ice bath</span></div>
</div>

<img class="case__photo" src="/assets/images/anodisation-process.webp" alt="Process: Al 6082-T6 samples, pickling, anodisation, sealing, then photo, SEM and thickness analysis">
<p class="case__note">With Dinis Carneiro and Francisca Carneiro. Presented as a course project; slides linked below.</p>

## The problem

<ul class="chips">
  <li><b>Chamber:</b> the combustion chamber is Al 6082-T6 and sits in contact with combustion residues</li>
  <li><b>Corrosion:</b> unprotected aluminium corrodes, as seen on a real chamber (below)</li>
  <li><b>Hard anodising:</b> 0 to 10 &deg;C, 2 to 3.6 A/dm&sup2; and 30 to 100 &micro;m coatings, with better corrosion and abrasion resistance</li>
</ul>

<img class="case__photo" style="max-width:34rem" src="/assets/images/anodisation-corrosion.webp" alt="Corrosion damage inside a combustion chamber" loading="lazy">

## Approach

<ol class="steps">
  <li><span class="label">01</span><h3>Prepare</h3><p>Cut 5 &times; 2 &times; 0.5 cm strips, grind with SiC 180 to 600, ultrasonic and solvent clean.</p></li>
  <li><span class="label">02</span><h3>Pickle</h3><p>3% NaOH for 2 min.</p></li>
  <li><span class="label">03</span><h3>Anodise</h3><p>10% H<sub>2</sub>SO<sub>4</sub> in an ice bath at 2 A/dm&sup2; for 10, 40, 150 and 300 min.</p></li>
  <li><span class="label">04</span><h3>Measure</h3><p>Cross-section, grind to 1000 mesh, measure thickness by optical microscopy.</p></li>
  <li><span class="label">05</span><h3>Seal</h3><p>Thickest sample in water at 95 &deg;C for 2 h, turning the oxide into boehmite, AlO(OH).</p></li>
</ol>

<div class="figs figs--photos">
  <figure><img src="/assets/images/anodisation-setup.webp" alt="Anodising set-up with power supply and ice bath" loading="lazy"><figcaption>Anodising set-up.</figcaption></figure>
  <figure><img src="/assets/images/anodisation-sealing.webp" alt="Sealing in hot water" loading="lazy"><figcaption>Sealing at 95 &deg;C.</figcaption></figure>
</div>

## Results

<div class="figs">
  <figure class="figs__wide">
    <img src="/assets/images/anodisation-thickness.webp" alt="Coating thickness against anodising time with R squared 0.9855" loading="lazy">
    <figcaption><b>Growth.</b> Thickness grows logarithmically with time, reaching about 85 &micro;m after 300 min (R&sup2; = 0.9855 against log time).</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/anodisation-crosssection.webp" alt="Optical cross-section of the anodised coating" loading="lazy">
    <figcaption><b>Cross-section.</b> Optical image used to measure the coating thickness.</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/anodisation-samples.webp" alt="Anodised samples: grey to golden to brown" loading="lazy">
    <figcaption><b>Colour.</b> From light grey and golden to brown as the coating thickens; more vivid after sealing.</figcaption>
  </figure>
</div>

The colour of the coating tracks its thickness: the thicker, the darker. Sealing makes the colour more vivid.

## Simulator

A Python model of the same process: oxide growth and current decay (Faraday's law, resistance and Ohm's law). Its example run below is a separate illustration with its own parameters, not a fit to the lab data.

<img class="case__photo" src="/assets/images/anodisation-sim.webp" alt="Simulated oxide thickness and current versus time" loading="lazy">
<p class="case__note">Simulator example run: 60 V, 0.2 m&sup2; surface, 0.7 A initial current, 5 hours, giving about 55 &micro;m and a current falling from 700 to 195 mA. Idealised model with uniform oxide growth.</p>

## How the model works

<ul class="chips">
  <li><b>Growth:</b> the oxide thickens as charge passes, following Faraday's law</li>
  <li><b>Self-limiting:</b> a thicker oxide is more resistive, so the current falls</li>
  <li><b>Porous:</b> pore fraction and process efficiency are adjustable</li>
</ul>

## Model

<ol class="steps">
  <li><span class="label">01</span><h3>Faraday's law</h3><p>Coating thickness from current and time: d = I·t·M / (x·y·ρ·F·A).</p></li>
  <li><span class="label">02</span><h3>Resistance</h3><p>Resistance R = d·ρe / A grows with the oxide thickness.</p></li>
  <li><span class="label">03</span><h3>Ohm's law</h3><p>I = U / R sets the decaying current at fixed voltage.</p></li>
  <li><span class="label">04</span><h3>Time stepping</h3><p>The three are coupled over 1000 steps; inputs are validated.</p></li>
  <li><span class="label">05</span><h3>Plot</h3><p>Thickness and current against time, saved at 300 DPI.</p></li>
</ol>

<p class="case__note">Inputs: molar mass, stoichiometry, density, resistivity, area, initial current and voltage; optional pore fraction, total time and efficiency.</p>

<p class="case__links"><a class="btn-solid" href="/assets/pdfs/anodisation-presentation.pdf">Slides (PDF)</a> <a class="btn-line" href="https://github.com/ilidio-costa/Anodization---RTS">Simulator on GitHub</a> <a class="btn-line" href="/projects/">All projects</a></p>

</div>

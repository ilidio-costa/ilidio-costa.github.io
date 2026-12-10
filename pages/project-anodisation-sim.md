---
layout: splash
title: "Anodisation of Al 6082-T6: Experiment and Simulation"
permalink: /pages/project-anodisation-sim/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">Personal project &nbsp;/&nbsp; Python &nbsp;/&nbsp; Electrochemistry</p>

# Anodisation of Al 6082-T6

<p class="case__lead">Anodising aluminium alloy 6082-T6 in the lab, measuring how the oxide thickens with time, plus a Python model of oxide growth and current decay.</p>

<div class="stats">
  <div><strong>~85 &micro;m</strong><span>oxide after 300 min</span></div>
  <div><strong>R&sup2; 0.9855</strong><span>thickness vs time fit</span></div>
  <div><strong>0 &deg;C</strong><span>10% H<sub>2</sub>SO<sub>4</sub> bath</span></div>
  <div><strong>4</strong><span>anodising times: 10, 40, 150, 300 min</span></div>
</div>

<img class="case__photo" src="/assets/images/anodisation-process.webp" alt="Process: Al 6082-T6 samples, pickling, anodisation, sealing, then photo, SEM and thickness analysis" loading="lazy">
<p class="case__note">Full process and results overview. The detailed report is still to come.</p>

## Process

<ol class="steps">
  <li><span class="label">01</span><h3>Samples</h3><p>Al 6082-T6 strips.</p></li>
  <li><span class="label">02</span><h3>Pickling</h3><p>3% NaOH at 35 &deg;C for 2 min.</p></li>
  <li><span class="label">03</span><h3>Anodising</h3><p>10% H<sub>2</sub>SO<sub>4</sub> at 0 &deg;C for 10, 40, 150 and 300 min.</p></li>
  <li><span class="label">04</span><h3>Sealing</h3><p>Water at 95 &deg;C for 2 h.</p></li>
  <li><span class="label">05</span><h3>Analysis</h3><p>Photos, SEM and thickness against time.</p></li>
</ol>

<div class="figs figs--photos">
  <figure><img src="/assets/images/anodisation-samples.webp" alt="Anodised Al 6082-T6 samples" loading="lazy"><figcaption>Anodised samples.</figcaption></figure>
  <figure><img src="/assets/images/anodisation-sealing.webp" alt="Sample sealing in hot water in a beaker on a hotplate" loading="lazy"><figcaption>Sealing in water at 95 &deg;C.</figcaption></figure>
</div>

## Simulator

A Python model of the same process: oxide growth and current decay at constant voltage.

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

<p class="case__links"><a class="btn-solid" href="https://github.com/ilidio-costa/Anodization---RTS">GitHub</a> <a class="btn-line" href="/projects/">All projects</a></p>

</div>

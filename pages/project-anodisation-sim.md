---
layout: splash
title: "Anodisation Process Simulator"
permalink: /pages/project-anodisation-sim/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">Personal project &nbsp;/&nbsp; Python &nbsp;/&nbsp; Electrochemistry</p>

# Anodisation process simulator

<p class="case__lead">A Python model of how the oxide layer grows and the current decays while aluminium is anodised at constant voltage.</p>

<div class="stats">
  <div><strong>~55 &micro;m</strong><span>oxide after 5 h, example run</span></div>
  <div><strong>700 &rarr; 195 mA</strong><span>current decay, example run</span></div>
  <div><strong>3</strong><span>governing equations</span></div>
  <div><strong>Al<sub>2</sub>O<sub>3</sub></strong><span>porous oxide</span></div>
</div>

<img class="case__photo" src="/assets/images/anodisation-sim.webp" alt="Simulated oxide thickness and current versus time" loading="lazy">
<p class="case__note">Example run: 60 V, 0.2 m&sup2; surface, 0.7 A initial current, 5 hours. Idealised model with uniform oxide growth.</p>

## The idea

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

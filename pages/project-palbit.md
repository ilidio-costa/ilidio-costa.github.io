---
layout: splash
title: "Topology Optimisation of an Additively Manufactured Milling Head"
permalink: /pages/project-palbit/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">Project &nbsp;/&nbsp; Palbit &amp; FEUP &nbsp;/&nbsp; Published in Metals</p>

# Topology optimisation of a milling head

<p class="case__lead">Redesigning an eight-insert milling head for laser powder bed fusion: lighter, and stiffer than the solid steel original.</p>

<div class="stats">
  <div><strong>&minus;10%</strong><span>weight</span></div>
  <div><strong>151 &micro;m</strong><span>max displacement (was 160)</span></div>
  <div><strong>13.5 kN</strong><span>validation load</span></div>
  <div><strong>45&deg;</strong><span>min overhang angle</span></div>
</div>

<img class="case__photo" src="/assets/images/palbit/palbit_banner.webp" alt="Topology optimised milling head" loading="lazy">
<p class="case__note">With Palbit S.A. Authors: Ilídio Brito Costa, Bruno Rafael Cunha, João Marouvo, Daniel Figueiredo, Bruno Miguel Guimarães, Manuel Fernando Vieira and José Manuel Costa. I carried out the structural redesign in nTop.</p>

## The challenge

<ul class="chips">
  <li><b>Lighter tools:</b> machining demands higher cutting speeds and efficiency</li>
  <li><b>Printable:</b> overhangs and powder removal must suit L-PBF</li>
  <li><b>Stiff enough:</b> a hollowed tool must survive real cutting forces</li>
</ul>

## Approach

<ol class="steps">
  <li><span class="label">01</span><h3>Design space</h3><p>One eighth of the head (one insert seat), patterned back to the full part.</p></li>
  <li><span class="label">02</span><h3>Optimise</h3><p>SIMP topology optimisation in nTop, minimising volume with displacement capped at 200 &micro;m.</p></li>
  <li><span class="label">03</span><h3>Constrain</h3><p>45&deg; minimum overhang to limit supports.</p></li>
  <li><span class="label">04</span><h3>Load case</h3><p>Cutting forces on the inserts with a 1.5 safety factor: 13,500 N.</p></li>
  <li><span class="label">05</span><h3>Compare</h3><p>Static FEA of the original and optimised heads.</p></li>
</ol>

## Result

The optimised head is 10% lighter and also stiffer: 151 &micro;m maximum displacement against 160 &micro;m for the original. The work was presented as a poster at the HiRev conference and published in <a href="https://doi.org/10.3390/met15070729">Metals</a>.

<p class="case__links"><a class="btn-line" href="https://doi.org/10.3390/met15070729">Read the paper</a> <a class="btn-line" href="/publications/">Publications</a> <a class="btn-line" href="/projects/">All projects</a></p>

</div>

---
layout: splash
title: "NiTi XRD Rietveld Refinement Pipeline"
permalink: /pages/project-rietveld-niti/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">Open-source project &nbsp;/&nbsp; Python &nbsp;/&nbsp; MIT licence</p>

# NiTi XRD Rietveld refinement pipeline

<p class="case__lead">An automated Python tool that fits X-ray diffraction patterns of Nitinol and separates the overlapping B2 austenite and B19' martensite phases.</p>

<div class="stats">
  <div><strong>B2</strong><span>austenite, cubic</span></div>
  <div><strong>B19'</strong><span>martensite, monoclinic</span></div>
  <div><strong>GUI</strong><span>no code to edit</span></div>
  <div><strong>PDF</strong><span>automated reports</span></div>
</div>

<img class="case__photo" style="max-width:16rem" src="/assets/images/rietveld-logo.webp" alt="Rietveld refinement pipeline logo" loading="lazy">
<p class="case__note">Built alongside my work on <a href="/pages/experience-niti/">L-PBF of NiTi</a>. Pipeline code only; thesis data is not included.</p>

## The challenge

<ul class="chips">
  <li><b>Overlap:</b> B2 and B19' peaks overlap heavily, so manual fitting is slow and subjective</li>
  <li><b>Consistency:</b> peak shapes must stay physically consistent across a whole dataset</li>
  <li><b>Texture:</b> printed and drawn samples are not randomly oriented</li>
</ul>

## How it works

<ol class="steps">
  <li><span class="label">01</span><h3>Background</h3><p>Masks the peaks and fits a polynomial baseline automatically.</p></li>
  <li><span class="label">02</span><h3>Anchor sample</h3><p>Extracts instrumental and microstrain broadening (Caglioti U, V, W) from a reference file.</p></li>
  <li><span class="label">03</span><h3>Sequential fits</h3><p>Locks that broadening for the other files, so they refine faster and more consistently.</p></li>
  <li><span class="label">04</span><h3>Texture mode</h3><p>Optional preferred orientations with March-Dollase, from CIF structures of both phases.</p></li>
  <li><span class="label">05</span><h3>Report</h3><p>Phase fractions, lattice parameters, fit statistics and plots in individual and summary PDFs.</p></li>
</ol>

## Also included

A tkinter interface for choosing files, toggling isotropic or anisotropic mode and editing orientations. Inverse pole figure maps show the tested orientations on a stereographic triangle (B2) and polar projection (B19'), coloured by texture strength and fit error.

<p class="case__links"><a class="btn-solid" href="https://github.com/ilidio-costa/rietveld_refinement_niti">GitHub</a> <a class="btn-line" href="/pages/experience-niti/">Master's thesis</a> <a class="btn-line" href="/projects/">All projects</a></p>

</div>

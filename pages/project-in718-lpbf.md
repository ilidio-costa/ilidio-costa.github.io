---
layout: splash
title: "Inconel 718 by L-PBF: Powder to Mechanical Properties"
permalink: /pages/project-in718-lpbf/
toc: false
mathjax: false
---

<div class="case" markdown="1">

<p class="label">Preprint &nbsp;/&nbsp; FEUP &amp; Hypermetal &nbsp;/&nbsp; Euro PM2025 poster</p>

# Inconel 718 by L-PBF: from powder to mechanical properties

<p class="case__lead">Characterising Inconel 718 powder and the specimens printed from it, as built and after heat treatment, in different orientations.</p>

<div class="stats">
  <div><strong>1286 MPa</strong><span>ultimate strength after heat treatment (858 as built)</span></div>
  <div><strong>1135 MPa</strong><span>yield strength after heat treatment (566 as built)</span></div>
  <div><strong>23 &micro;m</strong><span>powder D50, span 1.29</span></div>
  <div><strong>1.10</strong><span>Hausner ratio, Hall flow 21.8 s/50 g</span></div>
</div>

<img class="case__photo" src="/assets/images/in718-powder.webp" alt="SEM of the Inconel 718 powder: near-spherical particles, a hollow particle and a surface nitride" loading="lazy">
<p class="case__note">Authors: Ilídio B. Costa, Diogo Mota, Mariana Maia, Afonso Nogueira, José M. Costa and Elsa W. Sequeiros, from FEUP, Hypermetal and LAETA/INEGI. Euro PM2025 Congress. The paper was later withdrawn from the proceedings; this is the preprint.</p>

## The question

<ul class="chips">
  <li><b>Feedstock:</b> powder properties set the quality of the final build</li>
  <li><b>Microstructure:</b> as-built Inconel 718 has Laves phase that heat treatment must dissolve</li>
  <li><b>Anisotropy:</b> properties differ along and across the build direction</li>
</ul>

## Approach

<ol class="steps">
  <li><span class="label">01</span><h3>Powder</h3><p>SEM morphology and size distribution, EDS composition, Hall flow, Hausner ratio and densities.</p></li>
  <li><span class="label">02</span><h3>Print</h3><p>Renishaw RenAM 500E: 375 W, 1500 mm/s, 60 &micro;m layers, 90 &micro;m hatch, 463 J/mm&sup3;.</p></li>
  <li><span class="label">03</span><h3>Heat treat</h3><p>Solution at 980 &deg;C for 1 h and quench, then double ageing at 720 &deg;C and 620 &deg;C, 8 h each.</p></li>
  <li><span class="label">04</span><h3>Microstructure</h3><p>Optical and SEM imaging, EDS and Kikuchi patterns to identify phases.</p></li>
  <li><span class="label">05</span><h3>Properties</h3><p>Hardness maps along and across the build, tensile tests, fracture surfaces and surface roughness.</p></li>
</ol>

## Results

<div class="figs">
  <figure class="figs__wide">
    <img src="/assets/images/in718-psd.webp" alt="Particle size distribution of the powder" loading="lazy">
    <figcaption><b>Powder.</b> D10 9.9 &micro;m, D50 23.0 &micro;m, D90 39.6 &micro;m. Near-spherical particles with few satellites, giving good flowability.</figcaption>
  </figure>
  <figure class="figs__wide">
    <img src="/assets/images/in718-sem.webp" alt="SEM of as-built and heat-treated microstructure with Kikuchi patterns" loading="lazy">
    <figcaption><b>Microstructure.</b> As built (A) shows Laves phase between dendrites. After heat treatment (B) it is dissolved and &delta; phase precipitates, confirmed by Kikuchi patterns of &gamma; (C) and &delta; (D).</figcaption>
  </figure>
  <figure class="figs__wide">
    <img src="/assets/images/in718-fracture.webp" alt="Fracture surfaces of as-built and heat-treated tensile specimens" loading="lazy">
    <figcaption><b>Fracture.</b> As built: 858 MPa ultimate, 566 MPa yield, 36.8% elongation, fully dimpled. Heat treated: 1286 MPa, 1135 MPa, 19.4%, with smoother regions.</figcaption>
  </figure>
</div>

| | As built | Heat treated |
| :--- | :--- | :--- |
| Hardness, build direction | 285 &plusmn; 15 HV0.2 | 492 &plusmn; 21 HV0.2 |
| Hardness, across the build | 275 &plusmn; 6 HV0.2 | 467 &plusmn; 8 HV0.2 |
| Yield strength | 566 &plusmn; 1 MPa | 1135 &plusmn; 3 MPa |
| Ultimate strength | 858 &plusmn; 2 MPa | 1286 &plusmn; 4 MPa |
| Elongation | 36.8 &plusmn; 0.1 % | 19.4 &plusmn; 0.4 % |
| Density | 8.20 &plusmn; 0.08 g/cm&sup3; | 8.22 &plusmn; 0.01 g/cm&sup3; |

## Takeaways

Heat treatment raised yield strength by 101% and ultimate strength by 50%, at the cost of 47% of the elongation. Hardness anisotropy between the two directions grew from 3.6% to about 6%. Inclusions (titanium niobium nitride, aluminium titanium oxide) and a few lack-of-fusion pores were found, and a build stoppage left no porosity or extra roughness at the affected area.

## Poster

Presented as a poster at the Euro PM2025 Congress. The paper is not part of the proceedings.

<a href="/assets/pdfs/posters/europm2025-in718-lpbf-poster.pdf"><img class="case__photo" style="max-width:34rem;margin-left:auto;margin-right:auto" src="/assets/images/poster-in718-lpbf.webp" alt="Euro PM2025 poster: Characterization of Inconel 718 powder and specimens produced by L-PBF in different orientations" loading="lazy"></a>
<p class="case__note">Tap the poster to open the PDF.</p>

<p class="case__links"><a class="btn-solid" href="/assets/pdfs/papers/in718-lpbf-orientations-costa-et-al.pdf">Read the preprint (PDF)</a> <a class="btn-line" href="/assets/pdfs/posters/europm2025-in718-lpbf-poster.pdf">Poster (PDF)</a> <a class="btn-line" href="/projects/">All projects</a></p>

</div>

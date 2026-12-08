---
layout: splash
title: "Home"
author_profile: false
toc: false
page_class: home

featured:
  - title: "Parameter Optimisation for L-PBF of NiTi"
    meta: "Master's thesis · FEUP & CATEC · 2025"
    excerpt: "Optimising bulk processing parameters for laser powder bed fusion of the shape-memory alloy NiTi."
    url: "/pages/experience-niti/"
    image: /assets/images/niti-thumb.jpg
  - title: "Predictive Modeling of L-PBF Processing Maps"
    meta: "Personal project"
    excerpt: "Low computational cost simulation of processing maps for laser powder bed fusion."
    url: "/pages/project-PMoLPBFPM/"
    image: /assets/images/Logo_LPBF.png
  - title: "INVICTUS II"
    meta: "Porto Space Team"
    excerpt: "Hybrid chemical sounding rocket, externally pressurised via a pressure vessel."
    url: "/pages/project-invictusii/"
    image: /assets/images/invictusii_thumb.png
---

<header class="titleblock">
  <img class="titleblock__photo" src="/assets/images/profile.png" alt="Portrait of Ilídio Costa">
  <h1>Ilídio Costa</h1>
  <p class="titleblock__sub">Materials Engineer &middot; Additive Manufacturing &middot; Propulsion</p>
  <p class="titleblock__links"><a href="/resume/">Resume</a> &middot; <a href="/projects/">Projects</a> &middot; <a href="/contact/">Contact</a></p>
  <ul class="profile-links">
    <li><a href="/assets/pdfs/CV_Ilidio_Costa.pdf">CV</a></li>
    {% for l in site.data.links %}<li><a href="{{ l.url }}">{{ l.label }}</a></li>{% endfor %}
  </ul>
</header>

<figure class="banner">
  <div class="banner__img"></div>
  <figcaption><strong>Figure 1.</strong> Additively manufactured parts and the equipment behind them.</figcaption>
</figure>

<div class="abstract">
  <h2>Abstract</h2>
  <p>I work where metallurgy meets additive manufacturing and propulsion: developing laser powder bed fusion (L-PBF) process parameters, characterising powders and parts, and building hybrid rocket engines with the Porto Space Team. This page collects my <a href="/resume/">resume</a>, <a href="/projects/">case studies</a> and <a href="/contact/">contact details</a>.</p>
  <p class="keywords"><strong>Keywords:</strong> additive manufacturing, L-PBF, metallurgy, materials characterisation, hybrid rocket propulsion</p>
</div>

<section class="section">
  <h2>Research interests</h2>
  <dl class="interests">
    <dt>Additive manufacturing.</dt>
    <dd>L-PBF and DED process development for NiTi, Inconel 718 and stainless steels.</dd>
    <dt>Materials characterisation.</dt>
    <dd>SEM, EBSD, XRD and powder analysis to link process, microstructure and properties.</dd>
    <dt>Propulsion.</dt>
    <dd>Hybrid rocket engine design and simulation tools, from chemistry to hot fire.</dd>
  </dl>
</section>

<section class="section">
  <h2>Selected work</h2>
  {% include card-grid.html items=page.featured %}
  <p class="more"><a href="/projects/">All projects &rarr;</a></p>
</section>

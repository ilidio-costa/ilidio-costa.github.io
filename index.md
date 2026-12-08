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

<section class="hero">
  <video class="hero__video" autoplay muted loop playsinline preload="metadata" poster="/assets/video/hero-hotfire-poster.webp" aria-hidden="true">
    <source src="/assets/video/hero-hotfire.mp4" type="video/mp4">
  </video>
  <div class="hero__shade"></div>
  <div class="hero__inner">
    <p class="label">Materials Engineer &nbsp;/&nbsp; Additive Manufacturing &nbsp;/&nbsp; Propulsion</p>
    <h1>Ilídio Costa</h1>
    <p class="hero__lead">I develop metal additive manufacturing processes and build hybrid rocket engines, linking process, microstructure and performance.</p>
    <p class="hero__actions">
      <a class="btn-solid" href="/projects/">View projects</a>
      <a class="btn-line" href="/resume/">Resume</a>
    </p>
  </div>
  <p class="hero__caption label">Hot-fire test &middot; Porto Space Team</p>
</section>

<nav class="linkbar" aria-label="Profile links">
  <a href="/assets/pdfs/CV_Ilidio_Costa.pdf">CV</a>
  {% for l in site.data.links %}<a href="{{ l.url }}">{{ l.label }}</a>{% endfor %}
</nav>

<section class="block">
  <p class="label label--idx">01 &nbsp;Focus areas</p>
  <div class="caps">
    <div class="cap">
      <span class="cap__n">A</span>
      <h3>Additive manufacturing</h3>
      <p>L-PBF and DED process development for NiTi, Inconel 718 and stainless steels.</p>
    </div>
    <div class="cap">
      <span class="cap__n">B</span>
      <h3>Materials characterisation</h3>
      <p>SEM, EBSD, XRD and powder analysis to link process, microstructure and properties.</p>
    </div>
    <div class="cap">
      <span class="cap__n">C</span>
      <h3>Propulsion</h3>
      <p>Hybrid rocket engine design and simulation tools, from chemistry to hot fire.</p>
    </div>
  </div>
</section>

<section class="block">
  <div class="block__head">
    <p class="label label--idx">02 &nbsp;Selected work</p>
    <a class="arrowlink" href="/projects/">All projects</a>
  </div>
  {% include card-grid.html items=page.featured %}
</section>

<section class="split">
  <video class="split__media" autoplay muted loop playsinline preload="none" poster="/assets/video/lpbf-laser-poster.webp" aria-hidden="true">
    <source src="/assets/video/lpbf-laser.mp4" type="video/mp4">
  </video>
  <div class="split__text">
    <p class="label label--idx">03 &nbsp;In the lab</p>
    <h2>Laser powder bed fusion, up close</h2>
    <p>Setting up and running an L-PBF machine, from the first layer to characterising the finished part.</p>
    <a class="arrowlink" href="/pages/project-prima/">Prima Sharp 150 case study</a>
  </div>
</section>

<section class="cta">
  <p class="label">Contact</p>
  <h2>Let&rsquo;s build something.</h2>
  <p><a class="btn-solid" href="/contact/">Get in touch</a></p>
</section>

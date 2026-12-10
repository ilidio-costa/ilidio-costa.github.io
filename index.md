---
layout: splash
title: "Home"
author_profile: false
toc: false
page_class: home

---

<section class="hero">
  <video class="hero__video" autoplay muted loop playsinline preload="metadata" poster="/assets/video/hero-lpbf-poster.webp" aria-hidden="true">
    <source src="/assets/video/hero-lpbf.mp4" type="video/mp4">
  </video>
  <div class="hero__shade"></div>
  <div class="hero__inner">
    <div class="hero__id">
      <span class="hero__orbit"><img class="hero__photo" src="/assets/images/headshot-3.webp" alt="Ilídio Costa" width="104" height="104"><span class="hero__laser" aria-hidden="true" style="--sp:9s;--ph:0s"><i style="--x:-9px;--dl:0s"></i><i style="--x:-16px;--dl:.23s"></i><i style="--x:-5px;--dl:.41s"></i><i style="--x:12px;--dl:.12s"></i></span><span class="hero__laser" aria-hidden="true" style="--sp:13s;--ph:-6.5s"><i style="--x:-10px;--dl:.1s"></i><i style="--x:-17px;--dl:.3s"></i><i style="--x:-4px;--dl:.5s"></i><i style="--x:11px;--dl:.2s"></i></span></span>
      <div>
        <p class="label label--role">MAIT Additive Manufacturing Intern &nbsp;at&nbsp; The Exploration Company</p>
        <h1>Ilídio Costa</h1>
      </div>
    </div>
    <p class="hero__lead">I develop metal additive manufacturing processes, from L-PBF parameter optimisation to powder and part characterisation, linking process, microstructure and performance.</p>
    <p class="hero__actions">
      <a class="btn-solid" href="/publications/">Publications</a>
      <a class="btn-line" href="/resume/">Resume</a>
    </p>
  </div>
  <p class="hero__caption label">Laser powder bed fusion &middot; live build</p>
</section>

<nav class="linkbar" aria-label="Profile links">
  <a href="/assets/pdfs/CV_Ilidio_Costa.pdf">CV</a>
  {% for l in site.data.links %}<a href="{{ l.url }}">{{ l.label }}</a>{% endfor %}
</nav>

<section class="block">
  <div class="block__head">
    <p class="label label--idx">Experience</p>
    <a class="arrowlink" href="/resume/">Full resume</a>
  </div>
  {% include exp-list.html %}
</section>

<section class="block block--last">
  <p class="label label--idx">Explore</p>
  <div class="tiles">
    <a class="tile" href="/publications/"><span class="label">01</span><strong>Publications</strong><span class="tile__sub">Papers and conference articles</span></a>
    <a class="tile" href="/projects/"><span class="label">02</span><strong>Projects</strong><span class="tile__sub">Research and engineering case studies</span></a>
    <a class="tile" href="/resume/"><span class="label">03</span><strong>Resume</strong><span class="tile__sub">Education, skills and CV</span></a>
    <a class="tile" href="/contact/"><span class="label">04</span><strong>Contact</strong><span class="tile__sub">Get in touch</span></a>
  </div>
</section>

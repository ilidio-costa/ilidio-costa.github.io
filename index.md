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
      <span class="hero__orbit"><img class="hero__photo" src="/assets/images/headshot-3.webp" alt="Ilídio Costa" width="104" height="104"><span class="hero__sparks" aria-hidden="true"><i style="--a:-95deg;--d:74px;--dl:2.6s;--du:2.24s"></i><i style="--a:-72deg;--d:75px;--dl:1.36s;--du:2.24s"></i><i style="--a:-52deg;--d:58px;--dl:0.55s;--du:1.86s"></i><i style="--a:-35deg;--d:86px;--dl:1.84s;--du:1.5s"></i><i style="--a:-18deg;--d:74px;--dl:0.91s;--du:1.4s"></i><i style="--a:-4deg;--d:90px;--dl:1.9s;--du:1.95s"></i><i style="--a:10deg;--d:71px;--dl:2.89s;--du:2.02s"></i><i style="--a:26deg;--d:85px;--dl:1.95s;--du:1.99s"></i><i style="--a:44deg;--d:79px;--dl:0.19s;--du:1.34s"></i><i style="--a:62deg;--d:61px;--dl:1.8s;--du:2.16s"></i><i style="--a:84deg;--d:66px;--dl:1.32s;--du:2.23s"></i><i style="--a:-115deg;--d:79px;--dl:0.7s;--du:1.62s"></i><i style="--a:110deg;--d:46px;--dl:1.99s;--du:1.8s"></i><i style="--a:-140deg;--d:63px;--dl:1.22s;--du:1.91s"></i><i style="--a:135deg;--d:51px;--dl:2.12s;--du:1.65s"></i></span></span>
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

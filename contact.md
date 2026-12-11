---
layout: splash
title: "Contact"
permalink: /contact/
author_profile: false
description: "Contact Ilídio Costa by email, LinkedIn or GitHub."
toc: false
---

<header class="pagehead">
  <p class="label">05 &nbsp;/&nbsp; Contact</p>
  <h1>Contact</h1>
  <p class="pagehead__sub">Ready to build? The quickest way to reach me is by email or LinkedIn.</p>
</header>

<section class="block">
  <ul class="contactrows">
  {% for l in site.data.links %}
    <li><a href="{{ l.url }}"><span class="label">{{ l.label }}</span><span class="contactrows__v">{{ l.value }}</span><span class="contactrows__a">&nearr;</span></a></li>
  {% endfor %}
    <li><a href="/assets/pdfs/CV_Ilidio_Costa.pdf"><span class="label">CV</span><span class="contactrows__v">CV_Ilidio_Costa.pdf</span><span class="contactrows__a">&nearr;</span></a></li>
  </ul>
</section>

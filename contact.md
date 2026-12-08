---
layout: splash
title: "Contact"
permalink: /contact/
author_profile: false
toc: false
---

<header class="page-head">
  <div>
    <h1>Contact</h1>
    <p class="lead">Ready to build? The quickest way to reach me is by email or LinkedIn.</p>
  </div>
</header>

<ul class="contact-list">
{% for l in site.data.links %}
  <li><span class="contact-list__label">{{ l.label }}</span><a href="{{ l.url }}">{{ l.value }}</a></li>
{% endfor %}
  <li><span class="contact-list__label">CV</span><a href="/assets/pdfs/CV_Ilidio_Costa.pdf">CV_Ilidio_Costa.pdf</a></li>
</ul>

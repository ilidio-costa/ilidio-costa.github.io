---
layout: splash
title: "Contact"
permalink: /contact/
author_profile: false
toc: false
---

<header class="titleblock titleblock--left">
  <h1>Contact</h1>
  <p class="titleblock__sub">Ready to build? The quickest way to reach me is by email or LinkedIn.</p>
</header>

<section class="section">
  <h2>Correspondence</h2>
  <table class="booktabs">
    <tbody>
    {% for l in site.data.links %}
      <tr><th scope="row">{{ l.label }}</th><td><a href="{{ l.url }}">{{ l.value }}</a></td></tr>
    {% endfor %}
      <tr><th scope="row">CV</th><td><a href="/assets/pdfs/CV_Ilidio_Costa.pdf">CV_Ilidio_Costa.pdf</a></td></tr>
    </tbody>
  </table>
</section>

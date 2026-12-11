---
layout: splash
title: "Resume"
permalink: /resume/
author_profile: false
description: "Experience, publications, education and skills of Ilídio Costa, MSc Materials Engineering (FEUP), focused on metal additive manufacturing."
toc: false


education:
  - degree: "MSc Materials Engineering"
    where: "FEUP, Porto"
    when: "2025"
    points:
      - "<strong>Dissertation:</strong> Parameter Optimisation of Laser Powder Bed Fusion of NiTi."
      - "<strong>Focus:</strong> Metallurgy, Thermodynamics, and AM Process Development."
  - degree: "Powder Metallurgy Summer School"
    where: "EPMA, Sweden"
    when: "Jun 2025"
    points:
      - "Intensive 5-day training on Sintering, MIM, and HIP technologies."
  - degree: "BSc Materials Engineering"
    where: "FEUP, Porto"
    when: "2023"
    points:
      - "<strong>Dissertation:</strong> Characterisation of AISI 316L powders used in L-PBF."

skills:
  - group: "Manufacturing processes"
    items: ["Additive Manufacturing (AM)", "Laser Powder Bed Fusion (L-PBF)", "Directed Energy Deposition (DED)", "Fused Filament Fabrication (FFF)", "Welding", "Machining", "Casting"]
  - group: "Characterisation"
    items: ["SEM + EDS / EBSD", "X-Ray Diffraction (XRD)", "X-Ray Fluorescence (XRF)", "Optical Microscopy (OM)", "Laser Diffraction (LD)", "Differential Scanning Calorimetry (DSC)", "Atomic Absorption Spectroscopy (AAS)", "FTIR Spectroscopy", "Hall flow test", "Hausner ratio"]
  - group: "Software"
    items: ["Fusion 360 (CAD)", "NX Siemens (CAD, TopOpt)", "Onshape (CAD)", "nTop (parametric design, TopOpt, FEA)", "Abaqus (FEA)", "PowerMill (CAM)", "Materialise Magics", "Cura, Bambu Studio", "Granta EduPack", "ImageJ / Fiji", "TSL OIM Analysis & Data Collection", "GitHub"]
  - group: "Programming"
    items: ["Python", "NumPy", "Pandas", "Matplotlib", "pymatgen", "RocketCEA", "CoolProp", "Visual Basic"]

---

<header class="pagehead">
  <p class="label">03 &nbsp;/&nbsp; Resume</p>
  <h1>Resume</h1>
  <p class="pagehead__sub">Experience, publications, education and skills.</p>
  <p><a class="btn-line" href="/assets/pdfs/CV_Ilidio_Costa.pdf">Download CV (PDF)</a></p>
</header>

<section class="block">
  <p class="label label--idx">Experience</p>
  {% include exp-list.html %}
</section>

<section class="block">
  <div class="block__head">
    <p class="label label--idx">Publications</p>
    <a class="arrowlink" href="/publications/">Publications page</a>
  </div>
  {% include pub-list.html %}
</section>

<section class="block">
  <p class="label label--idx">Education</p>
  <ol class="rows">
  {% for e in page.education %}
    <li class="row">
      <span class="row__when label">{{ e.when }}</span>
      <div class="row__main">
        <h3>{{ e.degree }}</h3>
        <p class="row__org">{{ e.where }}</p>
        {% for p in e.points %}<p>{{ p }}</p>{% endfor %}
      </div>
    </li>
  {% endfor %}
  </ol>
</section>

<section class="block">
  <p class="label label--idx">Skills</p>
  <div class="skillgrid">
  {% for g in page.skills %}
    <div class="skillgrid__group">
      <h3 class="label">{{ g.group }}</h3>
      <ul class="chips">{% for s in g.items %}<li>{{ s }}</li>{% endfor %}</ul>
    </div>
  {% endfor %}
  </div>
</section>

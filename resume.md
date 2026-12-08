---
layout: splash
title: "Resume"
permalink: /resume/
author_profile: false
toc: false

experience:
  - role: "Research AM Engineer"
    org: "FEUP & CATEC"
    dates: "Feb 2025 – Oct 2025"
    summary: "Master's thesis: Parameter Optimisation for Laser Powder Bed Fusion of NiTi."
    url: "/pages/experience-niti/"
    logo: /assets/images/niti-thumb.jpg
  - role: "Engineering Journey & Leadership Progression"
    org: "Porto Space Team"
    dates: "Oct 2023 – Present"
    summary: "Aerospace engineering, from chemical research to hybrid propulsion leadership."
    url: "/pages/experience-pst-advisor/"
    logo: /assets/images/pst-thumb.png
  - role: "Student Researcher"
    org: "MatΣR"
    dates: "Aug 2023 – Aug 2024"
    summary: "Battery and energy storage research."
    url: "/pages/experience-mater/"
    logo: /assets/images/mater-thumb.png
  - role: "Material Engineer Intern"
    org: "Addcreative"
    dates: "Feb 2023 – Oct 2023"
    summary: "Powder characterisation for large-scale PBF-LB."
    url: "/pages/experience-addcreative/"
    logo: /assets/images/addcreative-thumb.png

education:
  - degree: "MSc Materials Engineering"
    where: "FEUP, Porto"
    when: "2025"
    points:
      - "<strong>Dissertation:</strong> Parameter Optimisation of Laser Powder Bed Fusion of NiTi."
      - "<strong>Focus:</strong> Metallurgy, Thermodynamics, and AM Process Development."
  - degree: "Powder Metallurgy Summer School"
    where: "EPMA, Sweden"
    when: "June 2025"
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

publications:
  - title: "Characterization of Inconel 718 Powder and Specimens Produced by L-PBF in Different Orientations"
    authors: "Ilídio Costa, Diogo Mota, Mariana Maia, Afonso Nogueira, José M. Costa & Elsa W. Sequeiros"
    venue: "Euro PM2025 Proceedings · Conference paper · Sep 2025"
    url: "https://doi.org/10.59499/ep256768283"
  - title: "Heat Treatments of Inconel 718 Produced by L-DED"
    authors: "Ilídio Costa, Bernardo L. Ribeiro, Dinis Carneiro, Bruno Cunha, José Monteiro & Elsa W. Sequeiros"
    venue: "Euro PM2025 Proceedings · Conference paper · Sep 2025"
    url: "https://doi.org/10.59499/ep256767779"
  - title: "Topology Optimization of a Milling Cutter Head for Additive Manufacturing"
    authors: "Ilídio Brito Costa, Bruno Rafael Cunha, João Marouvo, Daniel Figueiredo, Bruno Miguel Guimarães, Manuel Fernando Vieira & José Manuel Costa"
    venue: "Metals · Journal article · Jun 2025"
    url: "https://doi.org/10.3390/met15070729"
  - title: "Distinctive Electric Properties of Group 14 Oxides: SiO2, SiO, and SnO2"
    authors: "Antonio Guerreiro, Ilídio B. Costa, Antonio B. Vale & Maria Helena Braga"
    venue: "International Journal of Molecular Sciences · Journal article · Nov 2023"
    url: "https://doi.org/10.3390/ijms242115985"
---

<header class="page-head">
  <div>
    <h1>Resume</h1>
    <p class="lead">Education, experience, skills and publications.</p>
  </div>
  <a class="button button--primary" href="/assets/pdfs/CV_Ilidio_Costa.pdf">Download CV (PDF)</a>
</header>

<section class="section">
  <h2>Experience</h2>
  <ol class="timeline">
  {% for job in page.experience %}
    <li class="timeline__item">
      <div class="timeline__logo"><img src="{{ job.logo }}" alt="{{ job.org }} logo" loading="lazy"></div>
      <div class="timeline__body">
        <p class="timeline__dates">{{ job.dates }}</p>
        <h3>{{ job.role }} <span class="muted">· {{ job.org }}</span></h3>
        <p>{{ job.summary }}</p>
        <a href="{{ job.url }}">Read more &rarr;</a>
      </div>
    </li>
  {% endfor %}
  </ol>
</section>

<section class="section">
  <h2>Education</h2>
  <ul class="plain-list">
  {% for e in page.education %}
    <li>
      <h3>{{ e.degree }} <span class="muted">· {{ e.where }} · {{ e.when }}</span></h3>
      <ul>{% for p in e.points %}<li>{{ p }}</li>{% endfor %}</ul>
    </li>
  {% endfor %}
  </ul>
</section>

<section class="section">
  <h2>Skills</h2>
  <div class="skills">
  {% for g in page.skills %}
    <div class="skills__group">
      <h3>{{ g.group }}</h3>
      <ul class="tag-list">{% for s in g.items %}<li>{{ s }}</li>{% endfor %}</ul>
    </div>
  {% endfor %}
  </div>
</section>

<section class="section">
  <h2>Publications</h2>
  <ul class="plain-list publications">
  {% for p in page.publications %}
    <li>
      <h3><a href="{{ p.url }}">{{ p.title }}</a></h3>
      <p class="muted">{{ p.authors }}</p>
      <p class="small">{{ p.venue }}</p>
    </li>
  {% endfor %}
  </ul>
</section>

---
layout: splash
title: "Resume"
permalink: /resume/
author_profile: false
toc: false

experience:
  - role: "Additive Manufacturing Intern"
    org: "The Exploration Company"
    dates: "Present"
    summary: "Additive manufacturing internship in the MAIT (manufacturing, assembly, integration and test) department."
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
  - title: "Ferroionic Electrostatic Landscapes Enabling Wireless Energy Harvesting, Storage, and Sensing"
    authors: "M. Helena Braga, Beatriz M. Gomes, António B. Vale, Beatriz A. Maia, Ilídio B. Costa, Filipa Braz, Jorge C. Ribeiro & João C. Ribeiro"
    venue: "Advanced Electronic Materials · Journal article · Oct 2026"
    url: "https://doi.org/10.1002/aelm.202500821"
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

<header class="pagehead">
  <p class="label">02 &nbsp;/&nbsp; Resume</p>
  <h1>Resume</h1>
  <p class="pagehead__sub">Education, experience, skills and publications.</p>
  <p><a class="btn-line" href="/assets/pdfs/CV_Ilidio_Costa.pdf">Download CV (PDF)</a></p>
</header>

<section class="block">
  <p class="label label--idx">Experience</p>
  <ol class="rows">
  {% for job in page.experience %}
    <li class="row">
      <span class="row__when label">{{ job.dates }}</span>
      <div class="row__main">
        <h3>{% if job.url %}<a href="{{ job.url }}">{{ job.role }}</a>{% else %}{{ job.role }}{% endif %}</h3>
        <p class="row__org">{{ job.org }}</p>
        <p>{{ job.summary }}</p>
      </div>
    </li>
  {% endfor %}
  </ol>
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

<section class="block">
  <p class="label label--idx">Publications</p>
  <ol class="rows">
  {% for p in page.publications %}
    <li class="row">
      <span class="row__when label">{{ p.venue | split: " · " | last }}</span>
      <div class="row__main">
        <h3><a href="{{ p.url }}">{{ p.title }}</a></h3>
        <p class="row__org">{{ p.venue | split: " · " | first }} &middot; {{ p.venue | split: " · " | slice: 1 | first }}</p>
        <p class="row__authors">{{ p.authors }}</p>
      </div>
    </li>
  {% endfor %}
  </ol>
</section>

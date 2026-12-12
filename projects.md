---
layout: splash
title: "Projects"
permalink: /projects/
author_profile: false
description: "Case studies by Ilídio Costa: additive manufacturing, rocket propulsion and metallurgy projects, from NiTi L-PBF maps to hybrid rocket engines."
toc: false

groups:
  - name: "Additive manufacturing"
    intro: "Process, design and characterisation for metal AM."
    projects:
      - title: "Predictive Modeling of L-PBF Processing Maps"
        meta: "Personal project"
        excerpt: "Low computational cost simulation of processing maps for laser powder bed fusion."
        url: "/pages/project-PMoLPBFPM/"
        image: /assets/images/logo-lpbf-map.webp
        tags: [L-PBF, Python, Simulation]
      - title: "Inconel 718 by L-PBF in Different Orientations"
        meta: "Research project · FEUP & Hypermetal · 2025"
        excerpt: "Inconel 718 powder and L-PBF builds, as built and heat treated: 1286 MPa ultimate strength."
        url: "/pages/project-in718-lpbf/"
        image: /assets/images/in718-powder.webp
        tags: [Inconel 718, L-PBF, Characterisation]
      - title: "Topology Optimization of a Milling Cutter Head for AM"
        meta: "Research project · FEUP & Palbit · 2024–25"
        excerpt: "Redesigning a milling cutter head for additive manufacturing using topology optimisation."
        url: "/pages/project-palbit/"
        image: /assets/images/feup-thumb.png
        tags: [TopOpt, L-PBF, FEA]
      - title: "Prima Sharp 150"
        meta: "University project"
        excerpt: "Setting up a laser powder bed fusion system."
        url: "/pages/project-prima/"
        image: /assets/images/prima/printsharp150.png
        tags: [L-PBF, Machine setup]
  - name: "Propulsion"
    intro: "Hybrid rockets with the Porto Space Team."
    projects:
      - title: "INVICTUS II"
        meta: "Team project · Porto Space Team · 2024–25"
        excerpt: "Hybrid chemical sounding rocket, externally pressurised via a pressure vessel."
        url: "/pages/project-invictusii/"
        image: /assets/images/invictusii_thumb.webp
        tags: [Propulsion, Hybrid rocket]
      - title: "HyProSim"
        meta: "Team project · Porto Space Team"
        excerpt: "Hybrid rocket engine propulsion simulation, an engineering design tool."
        url: "/pages/project-hyprosim/"
        image: /assets/images/hyprosim.webp
        tags: [Propulsion, Python, Simulation]
      - title: "INVICTUS I"
        meta: "Team project · Porto Space Team · 2023–24"
        excerpt: "Hybrid chemical sounding rocket, self-pressurised."
        url: "/pages/project-invictus/"
        image: /assets/images/invictus_thumb.webp
        tags: [Propulsion, Hybrid rocket]
  - name: "Metallurgy and materials"
    intro: "Casting, welding, coatings and phase analysis."
    projects:
      - title: "Local Reinforcement of High-Cr White Cast Iron"
        meta: "Research project · FEUP & INEGI"
        excerpt: "In-situ TiC and TiB2 reinforcement of a wear-resistant cast iron, characterised by SEM, EBSD and hardness testing."
        url: "/pages/project-hcrwci/"
        image: /assets/images/hcrwci/thumb.webp
        tags: [Metallurgy, Casting, SEM/EBSD]
      - title: "Hard Anodisation of Al 6082-T6"
        meta: "University project · FEUP"
        excerpt: "Hard anodising Al 6082-T6 to protect a rocket combustion chamber: ~85 µm coatings, plus a Python growth model."
        url: "/pages/project-anodisation-sim/"
        image: /assets/images/anodisation-samples.webp
        tags: [Python, Electrochemistry, Simulation]
      - title: "Weld Joint Analysis of Super Duplex S32750"
        meta: "University project · FEUP · 2024"
        excerpt: "Multi-pass SMAW + SAW joint analysed for bead sequence, microstructure and hardness."
        url: "/pages/project-welding-s32750/"
        image: /assets/images/weld-macro.webp
        tags: [Welding, Duplex steel, Microscopy]
      - title: "NiTi XRD Rietveld Refinement Pipeline"
        meta: "Personal project"
        excerpt: "Automated Python Rietveld refinement of B2 and B19' phases in NiTi, with a GUI and PDF reports."
        url: "/pages/project-rietveld-niti/"
        image: /assets/images/rietveld-logo.webp
        tags: [XRD, NiTi, Python]
---

<header class="pagehead">
  <p class="label">04 &nbsp;/&nbsp; Projects</p>
  <h1>Projects</h1>
  <p class="pagehead__sub">Case studies from research, student rocketry and personal work. Grouped by field, with the strongest work first. Professional roles are on the <a href="/resume/">resume</a>.</p>
</header>

{% for group in page.groups %}
<section class="block">
  <h2 class="cards__group label label--idx">{{ group.name }}</h2>
  <p class="cards__intro">{{ group.intro }}</p>
  {% include card-grid.html items=group.projects %}
</section>
{% endfor %}

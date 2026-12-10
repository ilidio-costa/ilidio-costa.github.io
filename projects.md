---
layout: splash
title: "Projects"
permalink: /projects/
author_profile: false
toc: false

projects:
  - title: "Predictive Modeling of L-PBF Processing Maps"
    meta: "Personal project"
    excerpt: "Low computational cost simulation of processing maps for laser powder bed fusion."
    url: "/pages/project-PMoLPBFPM/"
    image: /assets/images/logo-lpbf-map.webp
    tags: ["L-PBF", "Python", "Simulation"]
  - title: "NiTi XRD Rietveld Refinement Pipeline"
    meta: "Personal project"
    excerpt: "Automated Python Rietveld refinement of B2 and B19' phases in NiTi, with a GUI and PDF reports."
    url: "/pages/project-rietveld-niti/"
    image: /assets/images/rietveld-logo.webp
    tags: ["XRD", "NiTi", "Python"]
  - title: "Hard Anodisation of Al 6082-T6"
    meta: "University project · FEUP"
    excerpt: "Hard anodising Al 6082-T6 to protect a rocket combustion chamber: ~85 µm coatings, plus a Python growth model."
    url: "/pages/project-anodisation-sim/"
    image: /assets/images/anodisation-samples.webp
    tags: ["Python", "Electrochemistry", "Simulation"]
  - title: "INVICTUS II"
    meta: "Porto Space Team"
    excerpt: "Hybrid chemical sounding rocket, externally pressurised via a pressure vessel."
    url: "/pages/project-invictusii/"
    image: /assets/images/invictusii_thumb.png
    tags: ["Propulsion", "Hybrid rocket"]
  - title: "HyProSim"
    meta: "Porto Space Team"
    excerpt: "Hybrid rocket engine propulsion simulation, an engineering design tool."
    url: "/pages/project-hyprosim/"
    image: /assets/images/hyprosim.png
    tags: ["Propulsion", "Python", "Simulation"]
  - title: "Topology Optimization of a Milling Cutter Head for AM"
    meta: "FEUP research project with Palbit"
    excerpt: "Redesigning a milling cutter head for additive manufacturing using topology optimisation."
    url: "/pages/project-palbit/"
    image: /assets/images/feup-thumb.png
    tags: ["TopOpt", "L-PBF", "FEA"]
  - title: "Inconel 718 by L-PBF in Different Orientations"
    meta: "Research project · FEUP"
    excerpt: "Inconel 718 powder and L-PBF builds, as built and heat treated: 1286 MPa ultimate strength."
    url: "/pages/project-in718-lpbf/"
    image: /assets/images/in718-powder.webp
    tags: ["Inconel 718", "L-PBF", "Characterisation"]
  - title: "Weld Joint Analysis of Super Duplex S32750"
    meta: "University project · FEUP"
    excerpt: "Multi-pass SMAW + SAW joint analysed for bead sequence, microstructure and hardness."
    url: "/pages/project-welding-s32750/"
    image: /assets/images/weld-macro.webp
    tags: ["Welding", "Duplex steel", "Microscopy"]
  - title: "Local Reinforcement of High-Cr White Cast Iron"
    meta: "Research report · FEUP"
    excerpt: "In-situ TiC and TiB2 reinforcement of a wear-resistant cast iron, characterised by SEM, EBSD and hardness testing."
    url: "/pages/project-hcrwci/"
    image: /assets/images/hcrwci/thumb.webp
    tags: ["Metallurgy", "Casting", "SEM/EBSD"]
  - title: "Prima Sharp 150"
    meta: "Academic project"
    excerpt: "Setting up a laser powder bed fusion system."
    url: "/pages/project-prima/"
    image: /assets/images/prima/printsharp150.png
    tags: ["L-PBF", "Machine setup"]
  - title: "INVICTUS I"
    meta: "Porto Space Team"
    excerpt: "Hybrid chemical sounding rocket, self-pressurised."
    url: "/pages/project-invictus/"
    image: /assets/images/invictus_thumb.png
    tags: ["Propulsion", "Hybrid rocket"]
---

<header class="pagehead">
  <p class="label">04 &nbsp;/&nbsp; Projects</p>
  <h1>Projects</h1>
  <p class="pagehead__sub">Case studies from research, student rocketry and personal work. Professional roles are on the <a href="/resume/">resume</a>.</p>
</header>

<section class="block">
  {% include card-grid.html items=page.projects %}
</section>

---
layout: splash
title: "Predictive Modeling of L-PBF Processing Maps"
permalink: /pages/project-PMoLPBFPM/
toc: true
toc_label: "Project Overview"
mathjax: true
---

**Project:** lpbf_map, Predictive Modeling of L-PBF Processing Maps | **Tools:** Python, NumPy, Matplotlib, pytest, PyPI | **Authors:** Ilídio Costa

## 1. Introduction

Finding good processing parameters for Laser Powder Bed Fusion (L-PBF) usually takes long and costly experimental campaigns. This personal project, now published as the open-source Python library [lpbf_map](https://github.com/ilidio-costa/lpbf_map) ([PyPI](https://pypi.org/project/lpbf-map/)), predicts melt pool geometry from analytical thermal models and uses established defect criteria to map which combinations of laser power, scan speed and beam size give dense parts and which lead to balling, lack of fusion or keyhole porosity.

<div style="text-align: center; margin-bottom: 20px;">
  <img src="/assets/images/Logo_LPBF.png" alt="lpbf_map logo" style="max-width: 25%; height: auto;">
</div>

The aim is a low computational cost tool: a full processing map is evaluated in seconds on a laptop, so it can narrow down the parameter window before the first print instead of replacing experiments.

## 2. Physics

### Melt pool models

- <b>Conduction mode (Eagar-Tsai):</b> A travelling Gaussian heat source on a semi-infinite substrate predicts the melt pool width $$W$$ and length $$L$$.
- <b>Keyhole mode (Gladush-Smurov):</b> Treats the laser as a cylindrical heat source to predict the depth $$D$$ at high intensities.
- <b>Dimensionless scaling (Rubenchik):</b> Normalizes the problem so that melt pool dimensions follow from universal functions of the normalized enthalpy $$B$$.

### Defect criteria

| Defect | Model | Defect condition |
| :--- | :--- | :--- |
| Balling | Plateau-Rayleigh | $$L/W \ge 2.3$$ |
| Balling | Yadroitsev stability | $$\pi W / L \le \sqrt{2/3}$$ |
| Lack of fusion | Geometric overlap | $$(h/W)^2 + t/D \ge 1$$ |
| Lack of fusion | Depth-to-layer ratio | $$D \le t \cdot \text{threshold}$$ |
| Keyholing | Geometric ratio | $$W/D < \text{threshold}$$ |
| Keyholing | King normalized enthalpy | $$\dfrac{A P}{\pi \rho C_p T_m \sqrt{\alpha v a^3}} > \dfrac{\pi T_b}{T_m}$$ |
| Keyholing | Gan universal | $$\dfrac{A P}{(T_m - T_{amb}) \pi \rho C_p \sqrt{\alpha v a^3}} > 6$$ |

Here $$P$$ is laser power, $$v$$ scan speed, $$a$$ beam radius, $$h$$ hatch spacing, $$t$$ layer thickness, $$A$$ absorptivity, and $$\rho$$, $$C_p$$, $$\alpha$$, $$T_m$$, $$T_b$$ the material's density, specific heat, thermal diffusivity, melting and boiling temperatures.

## 3. Software Design

The library uses composition over inheritance: independent objects are passed into a central physics engine, and each defect criterion is a self-contained plugin.

- <b>Material:</b> Thermophysical properties, loaded from a packaged JSON database (Al6061, MoNbTaW, NiTi, Ti-6Al-4V) or from a custom dictionary.
- <b>ProcessParameters:</b> Machine settings, accepting single values or NumPy grids so a whole map is evaluated in one vectorized call.
- <b>MeltPool:</b> Runs the thermal solvers and exposes length, width and depth in SI units, plus thermal cross-section plots.
- <b>PrintabilitySpace and DefectSuite:</b> Apply the chosen defect criteria in priority order to classify every point of the grid as safe or defective, and plot 2D maps and 3D safe-zone evolution.

```python
from lpbf_map import Material, ProcessParameters, MeltPool

material = Material.from_library("Ti64")
params = ProcessParameters(laser_power=250, scan_speed=1.0, beam_radius=50e-6)
pool = MeltPool(material=material, parameters=params)
print(f"Width: {pool.width * 1e6:.1f} µm | Depth: {pool.depth * 1e6:.1f} µm")
```

The project ships with a pytest suite, seven example Jupyter notebooks, and is installable with `pip install lpbf-map`.

<div style="text-align: center; margin-bottom: 20px;">
  <img src="https://raw.githubusercontent.com/ilidio-costa/lpbf_map/main/examples/plots/ti64_printability_map.png" alt="Predicted printability map for Ti-6Al-4V showing safe and defective regions over laser power and scan speed" style="max-width: 60%; height: auto;">
</div>

## 4. Key Takeaways

- <b>From physics to a usable tool:</b> Turned literature models of melt pool behaviour into a tested, documented and published Python package.
- <b>Extensible design:</b> The plugin structure lets new defect criteria or materials be added without touching the physics core.
- <b>Cheaper parameter development:</b> Analytical maps give a starting window for L-PBF parameter studies before any powder is spent.

[See the code on GitHub](https://github.com/ilidio-costa/lpbf_map)

[< Back to Portfolio](/)

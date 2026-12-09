---
layout: splash
title: "INVICTUS II"
permalink: /pages/project-invictusii/
toc: true
toc_label: "Project Overview"
mathjax: true
---

<!-- DRAFT: sentences marked "CONFIRM" below are guesses that need checking before publishing. -->

**Project:** INVICTUS II | **Skills:** Leadership, Hybrid Propulsion, Python, CoolProp, Test Data Analysis, Mentorship | **Authors:** Porto Space Team | **Timeline:** October 2024 - October 2025

## 1. Introduction

INVICTUS II is the second iteration of [Porto Space Team's](https://www.portospaceteam.pt/en) sounding rocket programme, aimed at the European Rocketry Challenge ([EuRoC25](https://euroc.pt/)) in the 3 km apogee category. Building on the first hybrid rocket, [INVICTUS](/pages/project-invictus/), the project set out to optimize every subsystem, from aerodynamics and propulsion to avionics and recovery, for a more efficient, reliable and refined vehicle.

<div style="text-align: center; margin-bottom: 20px;">
  <img src="/assets/images/invictusii_thumb.webp" alt="INVICTUS II mission patch for EuRoC 2025" style="max-width: 25%; height: auto;">
</div>

## 2. What Changed from INVICTUS

| Subsystem | INVICTUS (EuRoC24) | INVICTUS II (EuRoC25) |
| :--- | :--- | :--- |
| Oxidizer feed | Self-pressurized N<sub>2</sub>O tank | Externally pressurized N<sub>2</sub>O tank, fed by a pressure vessel |
| Combustion chamber | Paraffin-based fuel grain | Adds a mixer to improve oxidizer and fuel mixing |
| Design method | Iterative, test-driven | Simulation-first, with analytical models validated against test data |

External pressurization keeps the feed pressure more stable through the burn than relying on the oxidizer's own vapor pressure, and the mixer improves combustion efficiency. <!-- CONFIRM: the reasoning for both changes matches what the team intended. -->

## 3. My Role: Propulsion Department Leader

For this project the Chemical and Propulsion departments merged into a single Propulsion Department, which I led ([see full role](/pages/experience-pst-advisor/)).

- <b>Team management:</b> Coordinated the engineers designing and manufacturing the hybrid engine, ran weekly department meetings and work sessions, and represented the department in weekly meetings with the Lead Engineer and the other department leaders.
- <b>Recruitment and budget:</b> Ran the recruitment of new members with technical case studies and interviews, and built and managed the department's annual budget.
- <b>Analytical modeling:</b> Developed Python models (Pandas, Matplotlib, CoolProp) to evaluate Hot Fire and Cold Flow test data and to size components such as the oxidizer tank.
- <b>Engineering standards:</b> Wrote technical reports, literature reviews and safety protocols to standardize manufacturing and testing.

<div style="text-align: center; margin-bottom: 20px;">
  <img src="/assets/images/advisor/sim_over.png" alt="Overview of the Python simulation used to analyse hybrid engine test data" style="max-width: 75%; height: auto;">
</div>

<div style="text-align: center; margin-bottom: 20px;">
  <video width="75%" controls>
    <source src="/assets/images/advisor/static_test.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>
<!-- CONFIRM: this static test video is from the INVICTUS II engine. -->

## 4. Advisory Phase

After my year as department leader I moved to an advisory role while working on my Master's dissertation, focused on technical continuity ahead of EuRoC25:

- <b>Academic mentorship:</b> Supervised a Bachelor's dissertation on the topology optimization of the avionics bay support.
- <b>DfAM and material selection:</b> Taught team members Design for Additive Manufacturing principles and material selection methods.
- <b>HyProSim:</b> The simulation work on the static tests led me to found [HyProSim](/pages/project-hyprosim/), a hybrid engine simulator that won Best Poster Presentation at the 1st Space Education Summit.

## 5. EuRoC25

<!-- CONFIRM: add the EuRoC25 outcome (launch, apogee, recovery, awards) and a photo if you have one. -->
INVICTUS II competed at EuRoC25.

## 6. Key Takeaways

- <b>Leading through change:</b> Merging two departments into one workflow joined propellant research and propulsion hardware under a single plan.
- <b>Simulation-first engineering:</b> Validating designs with analytical models before testing saved hardware, time and budget.
- <b>Knowledge transfer:</b> Documentation, workshops and mentorship let the team keep improving after the people who built the first engine moved on.

[Official website](https://www.portospaceteam.pt/en/projects/invictus)
<!-- CONFIRM: is there a separate INVICTUS II page on the team website? -->

[< Back to Portfolio](/)

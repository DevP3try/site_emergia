<div align="center">

<img src="assets/banner.svg" alt="Emergia — Site_Emergia banner" width="100%">

</div>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5_SEMANTIC-181512?style=for-the-badge&labelColor=181512&color=D4B974" alt="HTML5 Semantic">
  <img src="https://img.shields.io/badge/CSS3_RESPONSIVE-181512?style=for-the-badge&labelColor=181512&color=D67A4B" alt="CSS3 Responsive">
  <img src="https://img.shields.io/badge_JAVASCRIPT_VANILLA-181512?style=for-the-badge&labelColor=181512&color=6BB37B" alt="JavaScript Vanilla">
  <img src="https://img.shields.io/badge/LICENSE_MIT-181512?style=for-the-badge&labelColor=181512&color=D67A4B" alt="License: MIT">
</p>

# 🌱 Site_Emergia

**Interactive educational portal on Emergy Synthesis and environmental accounting.**

This repository contains the final project of the **Programação Web Responsiva (PWR)** course at **Universidade Paulista (UNIP)**, developed as part of the **Atividades Práticas Supervisionadas (APS)**.

The website explains the concept of **emergy**, created by ecologist **Howard T. Odum**, and demonstrates how it measures the true energy — and environmental — cost of production through the **emergy of synthesis (seJ)**.

## Overview

- Fully static website built with **HTML5**, **CSS3** and **Vanilla JavaScript** (no frameworks, no build step).
- Educational content in Portuguese about **emergy**, sustainability indicators and real-world case studies.
- Interactive **Emergy Sustainability Indicators Calculator** with real-time computation of **Y**, **%Ren**, **EYR**, **ELR** and **ESI**.

## Site Architecture & Pages

| Page | File | Scope |
| --- | --- | --- |
| Home | `index.html` | Introduction to emergy, theoretical pillars, sustainability topics |
| About | `about.html` | Project context and academic credits |
| APS | `aps.html` | Supervised project scope and references |
| UNIP | `emergianaunip.html` | Emergy applied to the UNIP Paraíso campus |
| Practice | `emergianapratica.html` | Case studies: data centers, agriculture, energy, urban planning |
| Resources | `rec_mult.html` | Diagrams, tables, indicators and interactive calculator |

## Emergy Sustainability Indicators

The client-side calculator implements the following indicators:

- **Total Emergy:** `Y = R + N + F`
- **Renewability:** `%Ren = (R / Y) × 100`
- **Emergy Yield Ratio:** `EYR = Y / F`
- **Environmental Loading Ratio:** `ELR = (N + F) / R`
- **Emergy Sustainability Index:** `ESI = EYR / ELR`

Classification:

- `ESI > 5` → Sustainable long-term
- `1 ≤ ESI ≤ 5` → Transitional / Moderate
- `ESI < 1` → High environmental stress

## Getting Started

```bash
python -m http.server 8080
```

Then open <http://localhost:8080>.

Alternatively, open `index.html` directly in your browser.

## Credits & License

Developed by [@DevP3try](https://github.com/DevP3try) and the UNIP Computer Science team.

This project is licensed under the [MIT License](LICENSE).

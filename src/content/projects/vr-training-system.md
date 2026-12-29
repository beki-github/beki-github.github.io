---
plate: "02"
title: "VR Training System"
subtitle: "Modular step-by-step VR task framework and interaction mechanics built in Unity for Efuye Gela."
category: "Interactive Systems"
year: "2025–2026"
role: "Unity VR Developer"
status: "Production"
featured: true
order: 2
stack: ["Unity", "C#", "Meta Interaction SDK", "VR Profiling"]
highlights:
  - "Modular task sequencing architecture for guided interactive training."
  - "Reusable object-detection, spawning, and snap-placement systems."
  - "Diagnosed CPU and GPU bottlenecks to sustain target VR frame rates."
---

## Overview

Developed at **Efuye Gela**, this VR application delivers structured, hands-on training scenarios using Unity (C#) and the Meta Interaction SDK.

## What I Built

- **Modular VR Task System:** Designed a decoupled state/step framework allowing new training modules to be composed from reusable task definitions without rewriting core interaction logic.
- **Reusable Detection & Placement Mechanics:** Automated how virtual tools and items are recognized, spawned, validated, and locked into target positions during gameplay.
- **Performance Optimization:** Used Unity's Profiler and debugging tools to isolate frame-time spikes across CPU scripts and rendering passes, maintaining smooth comfort-critical VR framerates.

## Engineering Takeaway

Building for VR enforces strict frame-time budgets. Separating task progression logic from physical interaction components kept the codebase maintainable as scenarios grew while making profiling and targeted optimization straightforward.

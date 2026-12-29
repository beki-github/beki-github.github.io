---
plate: "01"
title: "Viewer3D"
subtitle: "Multithreaded OpenGL 4.3 real-time 3D image viewer with async GPU texture promotion."
category: "Graphics & Systems"
year: "2026"
role: "Sole Developer"
status: "Active"
featured: true
order: 1
stack: ["C++", "OpenGL 4.3", "GLSL", "GLM", "CMake", "stb_image"]
repoUrl: "https://github.com/beki-github/viewer3D"
highlights:
  - "Loads and displays 800+ textures without blocking the main render loop."
  - "Producer–consumer threading model separates disk I/O from GPU promotion."
  - "Cross-platform CMake build supporting Windows and Linux."
---

## Overview

Viewer3D is a real-time 3D environment built in modern C++ and OpenGL 4.3 (Core Profile) for navigating large image libraries as textured surfaces in space, controlled via a 6-DOF Euler-angle camera.

## Technical Architecture

- **Asynchronous Loader Thread:** Dedicated background worker iterates directories and decodes high-resolution images with `stb_image`, preventing frame hitching on the main thread.
- **Thread-Safe GPU Promotion Queue:** A mutex-protected `std::queue` marshals decoded CPU buffers onto the render thread for safe upload to GPU VRAM.
- **Aspect-Ratio Model Scaling:** Dynamic matrix math preserves native image proportions regardless of resolution.
- **Custom GLSL Shaders:** Minimal vertex and fragment pipeline built for clarity and consistent frame pacing.

## Key Engineering Challenge

Decoding hundreds of images synchronously on the render thread stalled camera movement and window events. Moving disk I/O and decoding to a producer thread while strictly confining OpenGL texture creation to the main consumer thread eliminated main-thread hitches and scaled cleanly to 800+ images.

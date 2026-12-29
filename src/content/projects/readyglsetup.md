---
plate: "03"
title: "readyGLsetup"
subtitle: "Cross-platform CMake & VS Code OpenGL starter template with automated shader pipelines."
category: "Graphics & Systems"
year: "2026"
role: "Creator & Maintainer"
status: "Open Source · 10 stars"
featured: true
order: 3
stack: ["C", "C++", "CMake", "OpenGL", "GLFW", "GLAD"]
repoUrl: "https://github.com/beki-github/readyGLsetup"
highlights:
  - "Zero-manual-DLL setup pre-linked with GLFW and GLAD."
  - "Automated shader asset copying from source to build directory on every compile."
  - "Unified CMake configuration for Windows (MSVC/MinGW) and Linux (GCC)."
---

## Overview

Setting up a C/C++ OpenGL environment often trips learners up with static linking, missing DLLs, and inconsistent CMake paths. **readyGLsetup** removes that friction so developers can clone, open in VS Code, build, and start writing shaders immediately.

## Key Features

- **Pre-linked Dependencies:** Ships ready with GLFW and GLAD configuration out of the box.
- **Automated Asset Pipeline:** Shaders are copied automatically from source into the build output directory whenever you compile, keeping relative paths intact.
- **Cross-Platform Builds:** One unified CMake script supports both Windows (MSVC/MinGW) and Linux (GCC).
- **Clean Distribution:** Produces a self-contained executable folder that can be shared cleanly without manual environment tweaking.

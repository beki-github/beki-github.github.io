---
plate: "04"
title: "Games Backend API"
subtitle: "Django REST backend for player auth, progress tracking, achievements, and leaderboards."
category: "Backend & Tools"
year: "2025"
role: "Backend Developer"
status: "Completed"
featured: true
order: 4
stack: ["Python", "Django", "DRF", "JWT", "SQLite"]
repoUrl: "https://github.com/beki-github/Alx_DjangoLearnLab"
highlights:
  - "JWT-authenticated REST API built with Django REST Framework."
  - "Tracks per-player progress, scores, levels, and global achievements."
  - "Includes public leaderboards and Django Admin management console."
---

## Overview

A lightweight, client-agnostic REST backend designed to power desktop, web, or mobile game clients. Built with Python, Django, and Django REST Framework.

## Architecture & Endpoints

- **Authentication:** User registration and stateless JWT token exchange via `djangorestframework-simplejwt`.
- **Relational Data Model:** Structured around `Game`, `PlayerProgress` (unique per player + game), `Achievement`, and timestamped `PlayerAchievement` records.
- **Leaderboards & Admin:** Public per-game leaderboard views paired with Django's built-in admin interface for rapid content moderation and catalog updates.

## Why It Matters

Demonstrates clean API design, authentication flows, and relational modeling tailored to real-time client applications.

---
title: "Smart Library & Book Recommendation System — Python MVC Desktop App"
slug: "smart-digital-library"
role: "Lead Software Developer"
organization: "Universitas Gadjah Mada — Academic Coursework Project"
period: "May – Jun 2026"
category: "engineering"
contextType: "academic"
contributionScope: "individual"
evidenceStatus: "actual"
section: "project"
featured: true
order: 5
summary: "Individually architected and built a modular 4-file Python desktop library management application using Object-Oriented Programming (OOP), Model-View-Controller (MVC) separation, Tkinter GUI, Role-Based Access Control, transaction safeguards, and a frequency-based adaptive book recommendation engine."
keyMetrics:
  - label: "Codebase Architecture"
    value: "4 MVC Modules"
    status: "actual"
    note: "Separated into main.py, model.py, view.py, and controller.py with anti-circular-import module boundaries."
  - label: "Access Control"
    value: "2 Roles (RBAC)"
    status: "actual"
    note: "Distinct Administrator and Reader workflows with validation preventing deletion of actively borrowed titles."
  - label: "Recommendation Engine"
    value: "Adaptive + Fallback"
    status: "actual"
    note: "Category-frequency ranking via collections.Counter.most_common() with list-slicing fallback for first-time readers."
  - label: "Delivery Scope"
    value: "Python Desktop App"
    status: "actual"
    note: "Individually built in Python and Tkinter as academic coursework; not deployed to an external institutional library."
tags:
  - "Python"
  - "OOP"
  - "MVC Architecture"
  - "Tkinter GUI"
  - "RBAC"
  - "Software Engineering"
---

## Context & Problem

Introductory desktop software projects frequently collapse data state, business rules, and UI widgets into a single tightly coupled script—causing circular imports, fragile state updates, and inconsistent transaction validation. This academic engineering project set out to design a clean, modular Python desktop library management application that separates concerns while delivering role-specific workflows and reader-aware book recommendations.

## My Role & Ownership Boundary

- **Individual End-to-End Ownership:** Served as **Lead Software Developer**, personally designing and implementing the complete 4-module Python desktop application—including Object-Oriented Programming (OOP) domain classes, MVC wiring, Tkinter user interface layout, transaction validation guards, and adaptive recommendation logic.
- **Explicit Technical & Deployment Scope:** Built in **Python** with **Tkinter GUI** and an in-memory data store as standalone academic software. It was not deployed to an external institutional library or production user base.

## Approach, Stack & Key Deliverables

- **Stack & Methods:** `Python`, Object-Oriented Programming (OOP), 4-file Model-View-Controller (MVC) architecture, `Tkinter` GUI (Grid Geometry Management), Role-Based Access Control (RBAC), transaction integrity checks, and `collections.Counter.most_common()` with list-slicing cold-start fallback.

1. **Modular 4-File MVC Architecture (`main.py`, `model.py`, `view.py`, `controller.py`):** Separated application bootstrapping, domain models and catalog state, Tkinter Grid Geometry UI components, and controller logic with deliberate anti-circular-import boundaries so business logic remains independent from interface layout.
2. **Role-Based Access Control (RBAC) & Transaction Safeguards:** Implemented distinct **Administrator** and **Reader** roles supporting end-to-end catalog management, borrowing/return flows, and explicit validation preventing administrators from deleting books currently on active loan.
3. **Frequency-Based Adaptive Recommendation Engine:** Built a lightweight recommendation module using Python's `collections.Counter.most_common()` to rank each reader's most frequently borrowed book categories, paired with deterministic **list-slicing fallback logic** so new readers without borrowing history still receive curated initial suggestions.

## Outcomes & Evidence Notes

- **Verified Implementation:** Delivered a functional, runnable modular Python desktop application meeting all academic coursework specifications for RBAC, catalog integrity, and adaptive recommendations.
- **Strict Terminology Discipline:** Architectural descriptions on this page reflect direct Python standard-library usage and verified four-module MVC separation without overstating unverified pattern labels.

## Key Takeaways

- **Explicit module boundaries pay off immediately:** Enforcing MVC separation and preventing circular imports kept feature additions (RBAC rules and recommendation logic) isolated without breaking UI code.
- **Simple deterministic heuristics beat unnecessary complexity:** Pairing `collections.Counter.most_common()` with a clean cold-start fallback solved reader personalization reliably with zero external ML dependencies.

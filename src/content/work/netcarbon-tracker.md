---
title: "NetCarbon Tracker — Multi-VM Linux SSH Monitoring & CO₂ Estimation Prototype"
slug: "netcarbon-tracker"
role: "Project Manager"
organization: "Universitas Gadjah Mada — Academic Systems & Networking Project"
period: "Oct – Dec 2025"
category: "engineering"
contextType: "academic"
contributionScope: "pm-led"
evidenceStatus: "mixed"
section: "project"
featured: true
order: 6
summary: "Managed scope, work packages, schedule, technical documentation, and final delivery for a team-built three-VM Linux SSH server monitoring CLI prototype polling CPU, RAM, and network utilization every 2 seconds with tri-color alerts and per-minute CO₂ estimates."
keyMetrics:
  - label: "Ownership Scope"
    value: "Project Manager"
    status: "actual"
    note: "Individually owned scope, work packages, task allocation, schedule, technical documentation, progress reviews, and final delivery."
  - label: "Virtual Lab Topology"
    value: "3 Linux VMs"
    status: "actual"
    note: "Multi-subnet virtual machine architecture (WEB-SRV, MAIL-SRV, INT-SRV) designed and configured by team engineers."
  - label: "SSH Telemetry Cadence"
    value: "2-Second Polling"
    status: "actual"
    note: "Team-built Python 3.10+ CLI collecting CPU, RAM, and network traffic via SSH (Paramiko) with tri-color visual alerts."
  - label: "Carbon Scaling Model"
    value: "6,400 / VM (19,200 total)"
    status: "simulated"
    note: "Case-study scaling coefficient of 6,400 simulated servers per monitored VM role (19,200 total simulated units across 3 VMs)—not managed server count or actual measured emissions."
tags:
  - "Technical PM"
  - "Linux Administration"
  - "Multi-Subnet Networking"
  - "SSH (Paramiko)"
  - "Python CLI"
  - "VirtualBox / VMware"
---

## Context & Problem

For an academic systems and networking final project (`Oct – Dec 2025`), our team built a lightweight command-line monitoring prototype that links real-time Linux server resource telemetry with carbon-footprint awareness (aligned with SDG 9, 12, and 13). The core challenge was coordinating multi-subnet virtual-machine setup, SSH polling automation, alert logic, and technical documentation into one reliable demonstration on a tight semester deadline.

## My Role & Ownership Boundary

Per verified team attribution, project leadership and technical implementation are strictly separated:

- **Individual Ownership (Project Manager):** Owned scope definition, work-package breakdown, task allocation, delivery timeline, technical documentation, progress reviews against test expectations, supervision, and final demonstration coordination.
- **Team-Built Technical Implementation:** Designed and built collaboratively by team engineers—specifically the three-VM Linux multi-subnet topology (`WEB-SRV`, `MAIL-SRV`, `INT-SRV`) and the Python CLI (SSH polling via `Paramiko`, Tricolor Output System alerts, and utilization-to-CO₂ conversion logic). Not claimed as individual code authorship or individual network design.

## Approach, Stack & Key Deliverables

- **Stack & Methods:** `Python 3.10+`, Linux Server Administration, SSH (`Paramiko`), Multi-Subnet Networking, `VirtualBox / VMware`, work-package scheduling, milestone tracking, and technical documentation.
- **Team-Designed Topology Overview:** A central monitoring host polls three isolated Linux virtual machines (`WEB-SRV`, `MAIL-SRV`, `INT-SRV`) over SSH via `Paramiko` every **2 seconds** to gather CPU, RAM, and network traffic telemetry.
- **Tricolor Output System & Carbon Telemetry:** CLI output surfaces live threshold alerts (`normal`, `warning`, `critical`) alongside per-minute estimated CO₂ figures computed using a simulated scaling coefficient of **6,400 servers per monitored VM role** (**19,200 total simulated server units** across the 3 VMs).
- **Deliverables:** Working CLI monitoring prototype, technical documentation report, live semester demonstration, and public team repository at [NetCarbonTracker_Development](https://github.com/daffaizdihar/NetCarbonTracker_Development).

## Outcomes & Evidence Notes

- **Verified Delivery:** Completed and demonstrated as a runnable academic CLI prototype on schedule under structured PM tracking.
- **Academic Prototype Boundary:** Built strictly for university coursework—not a commercial product or live production infrastructure deployment.
- **Simulated Parameter Caveat:** The **6,400 servers per VM** coefficient (**19,200 total simulated units** across `WEB-SRV`, `MAIL-SRV`, and `INT-SRV`) is a **simulated case-study model parameter** used to illustrate large-scale carbon impact, not a count of servers managed or actual measured emissions.

## Key Takeaways

- **Technical PMs remove ambiguity early:** Breaking networking, scripting, and documentation into concrete work packages kept dependent deliverables aligned without claiming to author every line of code.
- **Reviewing engineering outputs builds credible coordination:** Verifying SSH polling cadence, alert states, and CO₂ formula assumptions directly against team outputs ensured an honest, defensible demo.

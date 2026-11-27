# CareerAtlas AI

**Personalized Career Discovery, 8-Axis Skill-Gap Radar & Adaptive Learning Roadmap Engine** — built for **AI-Powered Career Development Hackathon (Unstop)**.

## Demo Video
- Watch 1080p Narrated Demo: [CareerAtlas AI Demo MP4](https://cdn.jsdelivr.net/gh/nitnx/careeratlas-ai@main/demo/careeratlas-ai-demo.mp4)
- GitHub Release Video Asset: [Release v1.0.0](https://github.com/nitnx/careeratlas-ai/releases/tag/v1.0.0)

## Problem Statement
Early-career computer science students face fragmented career advice: generic checklists ignore what a student has already shipped on GitHub, fail to quantify *which* missing skills carry the highest hiring leverage for a specific role, and rarely adapt to realistic weekly study budgets.

## Solution Overview
**CareerAtlas AI** maps a student's actual engineering signals into an 8-axis proficiency vector (`DSA`, `TypeScript/Web`, `Python/AI`, `Backend APIs`, `SQL/Databases`, `Cloud & DevOps`, `AppSec & Auth`, `System Design`) and computes:
1. **Live GitHub Profile Auto-Analysis (`/api/github-profile`)**: Fetches public repositories via the GitHub API, infers domain proficiency from languages, topics, and architecture keywords, and ranks top career matches immediately.
2. **5-Minute Diagnostic Calibration Quiz + Interactive Sliders**: Calibrates strengths and deficits cleanly in real time.
3. **Weighted Career Path Discovery & SVG Radar Visualization**: Compares current skills against 6 industry roles (`AI Systems Engineer`, `Full-Stack Product Engineer`, `Backend & Distributed Systems`, `AppSec Engineer`, `DevOps & Platform`, `Data & ML Engineer`) with India LPA & Global comp bands.
4. **Adaptive 8-Week Action Plan & Capstone Export**: Allocates the user's weekly study hours proportionally across top priority skill deficits, culminating in Week 7 capstone build + Week 8 deployment/mock interviews, with persistent task checkboxes and 1-click Markdown checklist export.

## Tech Stack
- **Frontend:** TypeScript, Vite, zero-dependency SVG Radar Visualization, CSS Grid/Glassmorphic UI
- **Backend Middleware:** Node HTTP Vite Plugin (`GET /api/health`, `GET /api/github-profile`) with IPv4-first DNS resolution and graceful offline heuristic fallback
- **Testing:** Vitest (`tests/careeratlas.test.ts`)

## Quick Start
```bash
npm install
npm test
npm run build
npm run dev -- --port 5175
```

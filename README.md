# VaultofCodes Portal

> **Interactive demo:** [Open VaultofCodes](https://ashish-k28.github.io/VaultOfCodes/)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20Website-d5f33f?style=for-the-badge&logo=googlechrome&logoColor=101515)](https://ashish-k28.github.io/VaultOfCodes/)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-101515?style=for-the-badge&logo=github)](https://ashish-k28.github.io/VaultOfCodes/)

![VaultofCodes portal preview](About%20Us%20Page%20-%20VaultOfCodes.png)

## Live Showcase

Visit the interactive website: **https://ashish-k28.github.io/VaultOfCodes/**

The site is deployed automatically to GitHub Pages whenever `main` is updated. GitHub Pages must be enabled with **Source: GitHub Actions** in the repository settings after the first workflow run.

A responsive React career and cohort portal for VaultofCodes. The app combines an editorial About experience with a searchable opportunity board backed by Google Sheets through Google Apps Script.

## Features

- About page with mission, learning model, impact metrics, and timeline
- Careers page with live Google Sheets synchronization
- Search by title, skills, or department
- Filters for role type, department, and work mode
- Opportunity details modal with share and external apply actions
- Local bookmark persistence using `localStorage`
- Active and non-expired roles only from the Apps Script API
- Responsive mobile navigation and layouts

## Tech Stack

- React 19
- Vite
- Lucide React
- Tailwind CSS and PostCSS
- Google Sheets + Google Apps Script

## Local Setup

```bash
npm install
npm run dev
```

The app starts with demo opportunities when no endpoint is configured. To use live data, create `.env` from `.env.example` and set:

```env
VITE_GOOGLE_SHEET_ENDPOINT=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Restart the dev server after changing environment variables.

## Google Sheets Setup

Create a sheet named `VaultofCodes_Careers_DB` with these exact headers:

```text
id | title | type | department | location | mode | experience | duration | skills | description | deadline | applyLink | status | featured | createdAt
```

Add the Apps Script from [google-apps-script.gs](google-apps-script.gs), then deploy it as a Web app with:

- Execute as: Me
- Who has access: Anyone

Paste the deployment URL into `.env` as `VITE_GOOGLE_SHEET_ENDPOINT`.

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The generated `dist` folder can be deployed to Vercel, Netlify, or GitHub Pages.

## Project Structure

```text
src/
  hooks/          Data loading and bookmark state
  services/       Google Sheets API service
  App.jsx         Portal views and application workflow
  App.css         Responsive visual system
  index.css       Global and Tailwind entry styles
google-apps-script.gs
.env.example
```

<a href="https://forstudyuse01.github.io/CivicPulse-AI/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner-dark.svg">
    <img alt="CivicPulse AI, a city that hears its residents. A 3D city with signals from water, roads, power and safety." src="docs/readme/banner-light.svg" width="100%">
  </picture>
</a>

<p align="center">
  <a href="https://github.com/ForStudyUse01/CivicPulse-AI/actions/workflows/deploy.yml"><img alt="Deploy status" src="https://github.com/ForStudyUse01/CivicPulse-AI/actions/workflows/deploy.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2447d6"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-2b1a12">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-2b1a12">
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-2b1a12">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-2b1a12">
</p>

<p align="center">
  <b><a href="https://forstudyuse01.github.io/CivicPulse-AI/">Open the live site</a></b> &nbsp;·&nbsp;
  <a href="https://forstudyuse01.github.io/CivicPulse-AI/demo.mp4">Watch the walkthrough (77 s)</a> &nbsp;·&nbsp;
  <a href="#guide-try-the-demo">Follow the guide</a> &nbsp;·&nbsp;
  <a href="#run-it-on-your-computer">Run it yourself</a>
</p>

CivicPulse AI is a hackathon project about how a city could take in problem reports, judge how urgent they are and show what happens to them.

It is a static website with a working front-end demo. There is no backend and no AI model. Your reports are saved in your own browser, and keyword rules classify them and show which words they matched.

[![Short clip of the landing page, with a 3D city behind the headline. Select it to open the live site.](docs/walkthrough.gif)](https://forstudyuse01.github.io/CivicPulse-AI/)

## Contents

- [How a report moves](#how-a-report-moves)
- [Guide: try the demo](#guide-try-the-demo)
- [How reports are judged](#how-reports-are-judged)
- [Screenshots](#screenshots)
- [Explore in 3D](#explore-in-3d)
- [Under the hood](#under-the-hood)
- [Run it on your computer](#run-it-on-your-computer)
- [Make it yours](#make-it-yours)
- [Troubleshooting](#troubleshooting)

## How a report moves

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/steps-dark.svg">
  <img alt="Four steps: sense, a resident reports; understand, keyword rules read it; prioritise, a score ranks it; act, its status is updated." src="docs/readme/steps-light.svg" width="100%">
</picture>

A person stays in charge of the ranking. A reviewer can overrule the urgency the rules chose, and has to say why.

## Guide: try the demo

Open the [live site](https://forstudyuse01.github.io/CivicPulse-AI/) and follow these seven steps. Nothing you type is sent to a city or a server.

### 1. Report a problem

Open [Report](https://forstudyuse01.github.io/CivicPulse-AI/#/report) and fill in the form. The ticket on the right updates as you type.

| Field | What it needs | Example |
|---|---|---|
| Title | At least 6 characters | Burst water pipe outside the clinic |
| What is happening | At least 20 characters | Water is flooding the road by the clinic entrance. |
| Category | The closest one | Water supply |
| Location | A pin on the map, or "Put pin at map centre" | |
| Street or landmark | At least 3 characters | Clinic Road gate |
| Photo | Optional | |

Select **Submit report**.

![The report form filled in, with a map pin and the draft ticket beside it](docs/readme/step-1.jpg)

### 2. Read why it was marked

You get a ticket number and the reasoning. The example above comes out **critical**: "flood" and "burst" make it high, and the clinic raises it one step.

![Classification showing water supply, critical urgency and the matched words](docs/readme/step-2.jpg)

### 3. Check the dashboard

Open [Dashboard](https://forstudyuse01.github.io/CivicPulse-AI/#/dashboard). Select a count at the top, such as **High priority**, or a category bar to narrow what you see.

![Dashboard charts for status, category and urgency](docs/readme/step-3.jpg)

### 4. Find it on the map

Open [Map](https://forstudyuse01.github.io/CivicPulse-AI/#/map). Pick a report from the list to see it in place. Urgency is shown by shape and size as well as colour.

![Street map with report markers and a list beside it](docs/readme/step-4.jpg)

### 5. Open the review queue

Open [Admin](https://forstudyuse01.github.io/CivicPulse-AI/#/admin). Reports are ordered by priority score, highest first. Select one to review it and update its status.

![Review queue ordered by priority score](docs/readme/step-5.jpg)

### 6. Overrule an urgency

If the rules got one wrong, choose another urgency, give a reason and select **Overrule urgency**. The queue reorders.

![Review panel with a new urgency and a typed reason](docs/readme/step-6.jpg)

### 7. See the record

Open the report. It says that a person set the urgency, what the rules had said and the reason given.

![Issue page noting that a person set the urgency, with the reason](docs/readme/step-7.jpg)

To start over, select **Reset demo data** on the admin page, then select it again to confirm.

## How reports are judged

### Urgency

The rules look for these words, including endings such as -s, -ed and -ing. The strongest match wins.

| Urgency | Words |
|---|---|
| Critical | live wire, exposed wire, sparking, fire, collapse, gas leak, electrocution, open manhole, injured, sinkhole |
| High | flood, accident, burst, danger, sewage, contaminated, no water, outage, fallen |
| Medium | leak, pothole, overflow, broken, blocked, dark, not working, dumping, smell |
| Low | none of the above |

A mention of a school, hospital, clinic, care home, anganwadi, playground or old age home raises the urgency one step.

### Priority score

The queue is sorted by this number.

| Part | Points |
|---|---|
| Urgency | low 40, medium 60, high 80, critical 100 |
| Residents reporting | 5 × log2(1 + residents) |
| Days waiting | 1 a day, up to 30 |
| Near a sensitive place | 25 |

The burst pipe from the guide scores 100 + 5 + 0 + 25 = **130**. The logarithm is deliberate: 200 complaints should not count 100 times more than 2, or the loudest areas always win. The weights are in [`src/lib/priority.ts`](src/lib/priority.ts).

## Screenshots

| Home, light | Home, dark |
|---|---|
| [![Landing page in the light theme](docs/home-light.jpg)](https://forstudyuse01.github.io/CivicPulse-AI/) | [![Landing page in the dark theme](docs/home-dark.jpg)](https://forstudyuse01.github.io/CivicPulse-AI/) |
| **Report an issue** | **City dashboard** |
| [![Report form with a draft ticket](docs/report.jpg)](https://forstudyuse01.github.io/CivicPulse-AI/#/report) | [![Dashboard with counts and charts](docs/dashboard.jpg)](https://forstudyuse01.github.io/CivicPulse-AI/#/dashboard) |
| **Map** | **Admin queue** |
| [![Street map with demo reports](docs/map.jpg)](https://forstudyuse01.github.io/CivicPulse-AI/#/map) | [![Ranked queue beside a report under review](docs/admin.jpg)](https://forstudyuse01.github.io/CivicPulse-AI/#/admin) |

<details>
<summary>One report in detail</summary>

![Issue page with description, classification and timeline](docs/issue.jpg)

</details>

## Explore in 3D

### The city

A small version of the city on the landing page, built from the same layout code with taller buildings. Drag to rotate, scroll to zoom and right-drag to move.

```stl
solid civicpulse
facet normal 0 0 -1
outer loop
vertex -45.2 8.4 0
vertex -45.2 13.2 0
vertex -40.4 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45.2 8.4 0
vertex -40.4 13.2 0
vertex -40.4 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45.2 8.4 6.72
vertex -40.4 8.4 6.72
vertex -40.4 13.2 6.72
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45.2 8.4 6.72
vertex -40.4 13.2 6.72
vertex -45.2 13.2 6.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45.2 8.4 0
vertex -40.4 8.4 0
vertex -40.4 8.4 6.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45.2 8.4 0
vertex -40.4 8.4 6.72
vertex -45.2 8.4 6.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40.4 13.2 0
vertex -45.2 13.2 0
vertex -45.2 13.2 6.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40.4 13.2 0
vertex -45.2 13.2 6.72
vertex -40.4 13.2 6.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45.2 13.2 0
vertex -45.2 8.4 0
vertex -45.2 8.4 6.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45.2 13.2 0
vertex -45.2 8.4 6.72
vertex -45.2 13.2 6.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40.4 8.4 0
vertex -40.4 13.2 0
vertex -40.4 13.2 6.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40.4 8.4 0
vertex -40.4 13.2 6.72
vertex -40.4 8.4 6.72
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -39.6 8.4 0
vertex -39.6 13.2 0
vertex -34.8 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -39.6 8.4 0
vertex -34.8 13.2 0
vertex -34.8 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -39.6 8.4 9.64
vertex -34.8 8.4 9.64
vertex -34.8 13.2 9.64
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -39.6 8.4 9.64
vertex -34.8 13.2 9.64
vertex -39.6 13.2 9.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -39.6 8.4 0
vertex -34.8 8.4 0
vertex -34.8 8.4 9.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -39.6 8.4 0
vertex -34.8 8.4 9.64
vertex -39.6 8.4 9.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -34.8 13.2 0
vertex -39.6 13.2 0
vertex -39.6 13.2 9.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -34.8 13.2 0
vertex -39.6 13.2 9.64
vertex -34.8 13.2 9.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -39.6 13.2 0
vertex -39.6 8.4 0
vertex -39.6 8.4 9.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -39.6 13.2 0
vertex -39.6 8.4 9.64
vertex -39.6 13.2 9.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -34.8 8.4 0
vertex -34.8 13.2 0
vertex -34.8 13.2 9.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -34.8 8.4 0
vertex -34.8 13.2 9.64
vertex -34.8 8.4 9.64
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45.2 2.8 0
vertex -45.2 7.6 0
vertex -40.4 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45.2 2.8 0
vertex -40.4 7.6 0
vertex -40.4 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45.2 2.8 6.56
vertex -40.4 2.8 6.56
vertex -40.4 7.6 6.56
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45.2 2.8 6.56
vertex -40.4 7.6 6.56
vertex -45.2 7.6 6.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45.2 2.8 0
vertex -40.4 2.8 0
vertex -40.4 2.8 6.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45.2 2.8 0
vertex -40.4 2.8 6.56
vertex -45.2 2.8 6.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40.4 7.6 0
vertex -45.2 7.6 0
vertex -45.2 7.6 6.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40.4 7.6 0
vertex -45.2 7.6 6.56
vertex -40.4 7.6 6.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45.2 7.6 0
vertex -45.2 2.8 0
vertex -45.2 2.8 6.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45.2 7.6 0
vertex -45.2 2.8 6.56
vertex -45.2 7.6 6.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40.4 2.8 0
vertex -40.4 7.6 0
vertex -40.4 7.6 6.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40.4 2.8 0
vertex -40.4 7.6 6.56
vertex -40.4 2.8 6.56
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -39.6 2.8 0
vertex -39.6 7.6 0
vertex -34.8 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -39.6 2.8 0
vertex -34.8 7.6 0
vertex -34.8 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -39.6 2.8 4.76
vertex -34.8 2.8 4.76
vertex -34.8 7.6 4.76
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -39.6 2.8 4.76
vertex -34.8 7.6 4.76
vertex -39.6 7.6 4.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -39.6 2.8 0
vertex -34.8 2.8 0
vertex -34.8 2.8 4.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -39.6 2.8 0
vertex -34.8 2.8 4.76
vertex -39.6 2.8 4.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -34.8 7.6 0
vertex -39.6 7.6 0
vertex -39.6 7.6 4.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -34.8 7.6 0
vertex -39.6 7.6 4.76
vertex -34.8 7.6 4.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -39.6 7.6 0
vertex -39.6 2.8 0
vertex -39.6 2.8 4.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -39.6 7.6 0
vertex -39.6 2.8 4.76
vertex -39.6 7.6 4.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -34.8 2.8 0
vertex -34.8 7.6 0
vertex -34.8 7.6 4.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -34.8 2.8 0
vertex -34.8 7.6 4.76
vertex -34.8 2.8 4.76
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45.2 -45.2 0
vertex -45.2 -34.8 0
vertex -34.8 -34.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45.2 -45.2 0
vertex -34.8 -34.8 0
vertex -34.8 -45.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45.2 -45.2 13.56
vertex -34.8 -45.2 13.56
vertex -34.8 -34.8 13.56
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45.2 -45.2 13.56
vertex -34.8 -34.8 13.56
vertex -45.2 -34.8 13.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45.2 -45.2 0
vertex -34.8 -45.2 0
vertex -34.8 -45.2 13.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45.2 -45.2 0
vertex -34.8 -45.2 13.56
vertex -45.2 -45.2 13.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -34.8 -34.8 0
vertex -45.2 -34.8 0
vertex -45.2 -34.8 13.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -34.8 -34.8 0
vertex -45.2 -34.8 13.56
vertex -34.8 -34.8 13.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45.2 -34.8 0
vertex -45.2 -45.2 0
vertex -45.2 -45.2 13.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45.2 -34.8 0
vertex -45.2 -45.2 13.56
vertex -45.2 -34.8 13.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -34.8 -45.2 0
vertex -34.8 -34.8 0
vertex -34.8 -34.8 13.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -34.8 -45.2 0
vertex -34.8 -34.8 13.56
vertex -34.8 -45.2 13.56
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 34.8 0
vertex -29.2 45.2 0
vertex -18.8 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 34.8 0
vertex -18.8 45.2 0
vertex -18.8 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 34.8 3.4
vertex -18.8 34.8 3.4
vertex -18.8 45.2 3.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 34.8 3.4
vertex -18.8 45.2 3.4
vertex -29.2 45.2 3.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 34.8 0
vertex -18.8 34.8 0
vertex -18.8 34.8 3.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 34.8 0
vertex -18.8 34.8 3.4
vertex -29.2 34.8 3.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 45.2 0
vertex -29.2 45.2 0
vertex -29.2 45.2 3.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 45.2 0
vertex -29.2 45.2 3.4
vertex -18.8 45.2 3.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 45.2 0
vertex -29.2 34.8 0
vertex -29.2 34.8 3.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 45.2 0
vertex -29.2 34.8 3.4
vertex -29.2 45.2 3.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 34.8 0
vertex -18.8 45.2 0
vertex -18.8 45.2 3.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 34.8 0
vertex -18.8 45.2 3.4
vertex -18.8 34.8 3.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 18.8 0
vertex -29.2 29.2 0
vertex -18.8 29.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 18.8 0
vertex -18.8 29.2 0
vertex -18.8 18.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 18.8 17.52
vertex -18.8 18.8 17.52
vertex -18.8 29.2 17.52
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 18.8 17.52
vertex -18.8 29.2 17.52
vertex -29.2 29.2 17.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 18.8 0
vertex -18.8 18.8 0
vertex -18.8 18.8 17.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 18.8 0
vertex -18.8 18.8 17.52
vertex -29.2 18.8 17.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 29.2 0
vertex -29.2 29.2 0
vertex -29.2 29.2 17.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 29.2 0
vertex -29.2 29.2 17.52
vertex -18.8 29.2 17.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 29.2 0
vertex -29.2 18.8 0
vertex -29.2 18.8 17.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 29.2 0
vertex -29.2 18.8 17.52
vertex -29.2 29.2 17.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 18.8 0
vertex -18.8 29.2 0
vertex -18.8 29.2 17.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 18.8 0
vertex -18.8 29.2 17.52
vertex -18.8 18.8 17.52
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 8.4 0
vertex -29.2 13.2 0
vertex -24.4 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 8.4 0
vertex -24.4 13.2 0
vertex -24.4 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 8.4 27.28
vertex -24.4 8.4 27.28
vertex -24.4 13.2 27.28
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 8.4 27.28
vertex -24.4 13.2 27.28
vertex -29.2 13.2 27.28
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 8.4 0
vertex -24.4 8.4 0
vertex -24.4 8.4 27.28
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 8.4 0
vertex -24.4 8.4 27.28
vertex -29.2 8.4 27.28
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 13.2 0
vertex -29.2 13.2 0
vertex -29.2 13.2 27.28
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 13.2 0
vertex -29.2 13.2 27.28
vertex -24.4 13.2 27.28
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 13.2 0
vertex -29.2 8.4 0
vertex -29.2 8.4 27.28
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 13.2 0
vertex -29.2 8.4 27.28
vertex -29.2 13.2 27.28
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 8.4 0
vertex -24.4 13.2 0
vertex -24.4 13.2 27.28
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 8.4 0
vertex -24.4 13.2 27.28
vertex -24.4 8.4 27.28
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 8.4 0
vertex -23.6 13.2 0
vertex -18.8 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 8.4 0
vertex -18.8 13.2 0
vertex -18.8 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 8.4 9.32
vertex -18.8 8.4 9.32
vertex -18.8 13.2 9.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 8.4 9.32
vertex -18.8 13.2 9.32
vertex -23.6 13.2 9.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 8.4 0
vertex -18.8 8.4 0
vertex -18.8 8.4 9.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 8.4 0
vertex -18.8 8.4 9.32
vertex -23.6 8.4 9.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 13.2 0
vertex -23.6 13.2 0
vertex -23.6 13.2 9.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 13.2 0
vertex -23.6 13.2 9.32
vertex -18.8 13.2 9.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 13.2 0
vertex -23.6 8.4 0
vertex -23.6 8.4 9.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 13.2 0
vertex -23.6 8.4 9.32
vertex -23.6 13.2 9.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 8.4 0
vertex -18.8 13.2 0
vertex -18.8 13.2 9.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 8.4 0
vertex -18.8 13.2 9.32
vertex -18.8 8.4 9.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 2.8 0
vertex -29.2 7.6 0
vertex -24.4 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 2.8 0
vertex -24.4 7.6 0
vertex -24.4 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 2.8 4.12
vertex -24.4 2.8 4.12
vertex -24.4 7.6 4.12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 2.8 4.12
vertex -24.4 7.6 4.12
vertex -29.2 7.6 4.12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 2.8 0
vertex -24.4 2.8 0
vertex -24.4 2.8 4.12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 2.8 0
vertex -24.4 2.8 4.12
vertex -29.2 2.8 4.12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 7.6 0
vertex -29.2 7.6 0
vertex -29.2 7.6 4.12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 7.6 0
vertex -29.2 7.6 4.12
vertex -24.4 7.6 4.12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 7.6 0
vertex -29.2 2.8 0
vertex -29.2 2.8 4.12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 7.6 0
vertex -29.2 2.8 4.12
vertex -29.2 7.6 4.12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 2.8 0
vertex -24.4 7.6 0
vertex -24.4 7.6 4.12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 2.8 0
vertex -24.4 7.6 4.12
vertex -24.4 2.8 4.12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 2.8 0
vertex -23.6 7.6 0
vertex -18.8 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 2.8 0
vertex -18.8 7.6 0
vertex -18.8 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 2.8 11.8
vertex -18.8 2.8 11.8
vertex -18.8 7.6 11.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 2.8 11.8
vertex -18.8 7.6 11.8
vertex -23.6 7.6 11.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 2.8 0
vertex -18.8 2.8 0
vertex -18.8 2.8 11.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 2.8 0
vertex -18.8 2.8 11.8
vertex -23.6 2.8 11.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 7.6 0
vertex -23.6 7.6 0
vertex -23.6 7.6 11.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 7.6 0
vertex -23.6 7.6 11.8
vertex -18.8 7.6 11.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 7.6 0
vertex -23.6 2.8 0
vertex -23.6 2.8 11.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 7.6 0
vertex -23.6 2.8 11.8
vertex -23.6 7.6 11.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 2.8 0
vertex -18.8 7.6 0
vertex -18.8 7.6 11.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 2.8 0
vertex -18.8 7.6 11.8
vertex -18.8 2.8 11.8
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 -39.6 0
vertex -29.2 -34.8 0
vertex -24.4 -34.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 -39.6 0
vertex -24.4 -34.8 0
vertex -24.4 -39.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 -39.6 4.52
vertex -24.4 -39.6 4.52
vertex -24.4 -34.8 4.52
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 -39.6 4.52
vertex -24.4 -34.8 4.52
vertex -29.2 -34.8 4.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 -39.6 0
vertex -24.4 -39.6 0
vertex -24.4 -39.6 4.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 -39.6 0
vertex -24.4 -39.6 4.52
vertex -29.2 -39.6 4.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 -34.8 0
vertex -29.2 -34.8 0
vertex -29.2 -34.8 4.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 -34.8 0
vertex -29.2 -34.8 4.52
vertex -24.4 -34.8 4.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 -34.8 0
vertex -29.2 -39.6 0
vertex -29.2 -39.6 4.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 -34.8 0
vertex -29.2 -39.6 4.52
vertex -29.2 -34.8 4.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 -39.6 0
vertex -24.4 -34.8 0
vertex -24.4 -34.8 4.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 -39.6 0
vertex -24.4 -34.8 4.52
vertex -24.4 -39.6 4.52
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 -39.6 0
vertex -23.6 -34.8 0
vertex -18.8 -34.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 -39.6 0
vertex -18.8 -34.8 0
vertex -18.8 -39.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 -39.6 4.64
vertex -18.8 -39.6 4.64
vertex -18.8 -34.8 4.64
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 -39.6 4.64
vertex -18.8 -34.8 4.64
vertex -23.6 -34.8 4.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 -39.6 0
vertex -18.8 -39.6 0
vertex -18.8 -39.6 4.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 -39.6 0
vertex -18.8 -39.6 4.64
vertex -23.6 -39.6 4.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 -34.8 0
vertex -23.6 -34.8 0
vertex -23.6 -34.8 4.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 -34.8 0
vertex -23.6 -34.8 4.64
vertex -18.8 -34.8 4.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 -34.8 0
vertex -23.6 -39.6 0
vertex -23.6 -39.6 4.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 -34.8 0
vertex -23.6 -39.6 4.64
vertex -23.6 -34.8 4.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 -39.6 0
vertex -18.8 -34.8 0
vertex -18.8 -34.8 4.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 -39.6 0
vertex -18.8 -34.8 4.64
vertex -18.8 -39.6 4.64
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 -45.2 0
vertex -29.2 -40.4 0
vertex -24.4 -40.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29.2 -45.2 0
vertex -24.4 -40.4 0
vertex -24.4 -45.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 -45.2 4.24
vertex -24.4 -45.2 4.24
vertex -24.4 -40.4 4.24
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29.2 -45.2 4.24
vertex -24.4 -40.4 4.24
vertex -29.2 -40.4 4.24
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 -45.2 0
vertex -24.4 -45.2 0
vertex -24.4 -45.2 4.24
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -29.2 -45.2 0
vertex -24.4 -45.2 4.24
vertex -29.2 -45.2 4.24
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 -40.4 0
vertex -29.2 -40.4 0
vertex -29.2 -40.4 4.24
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24.4 -40.4 0
vertex -29.2 -40.4 4.24
vertex -24.4 -40.4 4.24
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 -40.4 0
vertex -29.2 -45.2 0
vertex -29.2 -45.2 4.24
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -29.2 -40.4 0
vertex -29.2 -45.2 4.24
vertex -29.2 -40.4 4.24
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 -45.2 0
vertex -24.4 -40.4 0
vertex -24.4 -40.4 4.24
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24.4 -45.2 0
vertex -24.4 -40.4 4.24
vertex -24.4 -45.2 4.24
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 -45.2 0
vertex -23.6 -40.4 0
vertex -18.8 -40.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -23.6 -45.2 0
vertex -18.8 -40.4 0
vertex -18.8 -45.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 -45.2 3.96
vertex -18.8 -45.2 3.96
vertex -18.8 -40.4 3.96
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -23.6 -45.2 3.96
vertex -18.8 -40.4 3.96
vertex -23.6 -40.4 3.96
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 -45.2 0
vertex -18.8 -45.2 0
vertex -18.8 -45.2 3.96
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -23.6 -45.2 0
vertex -18.8 -45.2 3.96
vertex -23.6 -45.2 3.96
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 -40.4 0
vertex -23.6 -40.4 0
vertex -23.6 -40.4 3.96
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -18.8 -40.4 0
vertex -23.6 -40.4 3.96
vertex -18.8 -40.4 3.96
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 -40.4 0
vertex -23.6 -45.2 0
vertex -23.6 -45.2 3.96
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -23.6 -40.4 0
vertex -23.6 -45.2 3.96
vertex -23.6 -40.4 3.96
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 -45.2 0
vertex -18.8 -40.4 0
vertex -18.8 -40.4 3.96
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -18.8 -45.2 0
vertex -18.8 -40.4 3.96
vertex -18.8 -45.2 3.96
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 40.4 0
vertex -13.2 45.2 0
vertex -8.4 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 40.4 0
vertex -8.4 45.2 0
vertex -8.4 40.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 40.4 12.84
vertex -8.4 40.4 12.84
vertex -8.4 45.2 12.84
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 40.4 12.84
vertex -8.4 45.2 12.84
vertex -13.2 45.2 12.84
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 40.4 0
vertex -8.4 40.4 0
vertex -8.4 40.4 12.84
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 40.4 0
vertex -8.4 40.4 12.84
vertex -13.2 40.4 12.84
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 45.2 0
vertex -13.2 45.2 0
vertex -13.2 45.2 12.84
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 45.2 0
vertex -13.2 45.2 12.84
vertex -8.4 45.2 12.84
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 45.2 0
vertex -13.2 40.4 0
vertex -13.2 40.4 12.84
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 45.2 0
vertex -13.2 40.4 12.84
vertex -13.2 45.2 12.84
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 40.4 0
vertex -8.4 45.2 0
vertex -8.4 45.2 12.84
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 40.4 0
vertex -8.4 45.2 12.84
vertex -8.4 40.4 12.84
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 40.4 0
vertex -7.6 45.2 0
vertex -2.8 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 40.4 0
vertex -2.8 45.2 0
vertex -2.8 40.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 40.4 11.76
vertex -2.8 40.4 11.76
vertex -2.8 45.2 11.76
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 40.4 11.76
vertex -2.8 45.2 11.76
vertex -7.6 45.2 11.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 40.4 0
vertex -2.8 40.4 0
vertex -2.8 40.4 11.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 40.4 0
vertex -2.8 40.4 11.76
vertex -7.6 40.4 11.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 45.2 0
vertex -7.6 45.2 0
vertex -7.6 45.2 11.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 45.2 0
vertex -7.6 45.2 11.76
vertex -2.8 45.2 11.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 45.2 0
vertex -7.6 40.4 0
vertex -7.6 40.4 11.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 45.2 0
vertex -7.6 40.4 11.76
vertex -7.6 45.2 11.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 40.4 0
vertex -2.8 45.2 0
vertex -2.8 45.2 11.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 40.4 0
vertex -2.8 45.2 11.76
vertex -2.8 40.4 11.76
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 34.8 0
vertex -13.2 39.6 0
vertex -8.4 39.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 34.8 0
vertex -8.4 39.6 0
vertex -8.4 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 34.8 13.52
vertex -8.4 34.8 13.52
vertex -8.4 39.6 13.52
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 34.8 13.52
vertex -8.4 39.6 13.52
vertex -13.2 39.6 13.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 34.8 0
vertex -8.4 34.8 0
vertex -8.4 34.8 13.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 34.8 0
vertex -8.4 34.8 13.52
vertex -13.2 34.8 13.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 39.6 0
vertex -13.2 39.6 0
vertex -13.2 39.6 13.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 39.6 0
vertex -13.2 39.6 13.52
vertex -8.4 39.6 13.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 39.6 0
vertex -13.2 34.8 0
vertex -13.2 34.8 13.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 39.6 0
vertex -13.2 34.8 13.52
vertex -13.2 39.6 13.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 34.8 0
vertex -8.4 39.6 0
vertex -8.4 39.6 13.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 34.8 0
vertex -8.4 39.6 13.52
vertex -8.4 34.8 13.52
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 34.8 0
vertex -7.6 39.6 0
vertex -2.8 39.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 34.8 0
vertex -2.8 39.6 0
vertex -2.8 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 34.8 16
vertex -2.8 34.8 16
vertex -2.8 39.6 16
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 34.8 16
vertex -2.8 39.6 16
vertex -7.6 39.6 16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 34.8 0
vertex -2.8 34.8 0
vertex -2.8 34.8 16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 34.8 0
vertex -2.8 34.8 16
vertex -7.6 34.8 16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 39.6 0
vertex -7.6 39.6 0
vertex -7.6 39.6 16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 39.6 0
vertex -7.6 39.6 16
vertex -2.8 39.6 16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 39.6 0
vertex -7.6 34.8 0
vertex -7.6 34.8 16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 39.6 0
vertex -7.6 34.8 16
vertex -7.6 39.6 16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 34.8 0
vertex -2.8 39.6 0
vertex -2.8 39.6 16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 34.8 0
vertex -2.8 39.6 16
vertex -2.8 34.8 16
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 8.4 0
vertex -13.2 13.2 0
vertex -8.4 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 8.4 0
vertex -8.4 13.2 0
vertex -8.4 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 8.4 34.08
vertex -8.4 8.4 34.08
vertex -8.4 13.2 34.08
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 8.4 34.08
vertex -8.4 13.2 34.08
vertex -13.2 13.2 34.08
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 8.4 0
vertex -8.4 8.4 0
vertex -8.4 8.4 34.08
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 8.4 0
vertex -8.4 8.4 34.08
vertex -13.2 8.4 34.08
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 13.2 0
vertex -13.2 13.2 0
vertex -13.2 13.2 34.08
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 13.2 0
vertex -13.2 13.2 34.08
vertex -8.4 13.2 34.08
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 13.2 0
vertex -13.2 8.4 0
vertex -13.2 8.4 34.08
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 13.2 0
vertex -13.2 8.4 34.08
vertex -13.2 13.2 34.08
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 8.4 0
vertex -8.4 13.2 0
vertex -8.4 13.2 34.08
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 8.4 0
vertex -8.4 13.2 34.08
vertex -8.4 8.4 34.08
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 8.4 0
vertex -7.6 13.2 0
vertex -2.8 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 8.4 0
vertex -2.8 13.2 0
vertex -2.8 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 8.4 26.32
vertex -2.8 8.4 26.32
vertex -2.8 13.2 26.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 8.4 26.32
vertex -2.8 13.2 26.32
vertex -7.6 13.2 26.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 8.4 0
vertex -2.8 8.4 0
vertex -2.8 8.4 26.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 8.4 0
vertex -2.8 8.4 26.32
vertex -7.6 8.4 26.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 13.2 0
vertex -7.6 13.2 0
vertex -7.6 13.2 26.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 13.2 0
vertex -7.6 13.2 26.32
vertex -2.8 13.2 26.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 13.2 0
vertex -7.6 8.4 0
vertex -7.6 8.4 26.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 13.2 0
vertex -7.6 8.4 26.32
vertex -7.6 13.2 26.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 8.4 0
vertex -2.8 13.2 0
vertex -2.8 13.2 26.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 8.4 0
vertex -2.8 13.2 26.32
vertex -2.8 8.4 26.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 2.8 0
vertex -13.2 7.6 0
vertex -8.4 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -13.2 2.8 0
vertex -8.4 7.6 0
vertex -8.4 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 2.8 29.32
vertex -8.4 2.8 29.32
vertex -8.4 7.6 29.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -13.2 2.8 29.32
vertex -8.4 7.6 29.32
vertex -13.2 7.6 29.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 2.8 0
vertex -8.4 2.8 0
vertex -8.4 2.8 29.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -13.2 2.8 0
vertex -8.4 2.8 29.32
vertex -13.2 2.8 29.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 7.6 0
vertex -13.2 7.6 0
vertex -13.2 7.6 29.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.4 7.6 0
vertex -13.2 7.6 29.32
vertex -8.4 7.6 29.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 7.6 0
vertex -13.2 2.8 0
vertex -13.2 2.8 29.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -13.2 7.6 0
vertex -13.2 2.8 29.32
vertex -13.2 7.6 29.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 2.8 0
vertex -8.4 7.6 0
vertex -8.4 7.6 29.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.4 2.8 0
vertex -8.4 7.6 29.32
vertex -8.4 2.8 29.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12.24 3.76 29.32
vertex -12.24 6.64 29.32
vertex -9.36 6.64 29.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12.24 3.76 29.32
vertex -9.36 6.64 29.32
vertex -9.36 3.76 29.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12.24 3.76 38.12
vertex -9.36 3.76 38.12
vertex -9.36 6.64 38.12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12.24 3.76 38.12
vertex -9.36 6.64 38.12
vertex -12.24 6.64 38.12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12.24 3.76 29.32
vertex -9.36 3.76 29.32
vertex -9.36 3.76 38.12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12.24 3.76 29.32
vertex -9.36 3.76 38.12
vertex -12.24 3.76 38.12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9.36 6.64 29.32
vertex -12.24 6.64 29.32
vertex -12.24 6.64 38.12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9.36 6.64 29.32
vertex -12.24 6.64 38.12
vertex -9.36 6.64 38.12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12.24 6.64 29.32
vertex -12.24 3.76 29.32
vertex -12.24 3.76 38.12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12.24 6.64 29.32
vertex -12.24 3.76 38.12
vertex -12.24 6.64 38.12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9.36 3.76 29.32
vertex -9.36 6.64 29.32
vertex -9.36 6.64 38.12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9.36 3.76 29.32
vertex -9.36 6.64 38.12
vertex -9.36 3.76 38.12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 2.8 0
vertex -7.6 7.6 0
vertex -2.8 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.6 2.8 0
vertex -2.8 7.6 0
vertex -2.8 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 2.8 37.6
vertex -2.8 2.8 37.6
vertex -2.8 7.6 37.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.6 2.8 37.6
vertex -2.8 7.6 37.6
vertex -7.6 7.6 37.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 2.8 0
vertex -2.8 2.8 0
vertex -2.8 2.8 37.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.6 2.8 0
vertex -2.8 2.8 37.6
vertex -7.6 2.8 37.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 7.6 0
vertex -7.6 7.6 0
vertex -7.6 7.6 37.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.8 7.6 0
vertex -7.6 7.6 37.6
vertex -2.8 7.6 37.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 7.6 0
vertex -7.6 2.8 0
vertex -7.6 2.8 37.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.6 7.6 0
vertex -7.6 2.8 37.6
vertex -7.6 7.6 37.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 2.8 0
vertex -2.8 7.6 0
vertex -2.8 7.6 37.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.8 2.8 0
vertex -2.8 7.6 37.6
vertex -2.8 2.8 37.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 40.4 0
vertex 2.8 45.2 0
vertex 7.6 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 40.4 0
vertex 7.6 45.2 0
vertex 7.6 40.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 40.4 15.28
vertex 7.6 40.4 15.28
vertex 7.6 45.2 15.28
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 40.4 15.28
vertex 7.6 45.2 15.28
vertex 2.8 45.2 15.28
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 40.4 0
vertex 7.6 40.4 0
vertex 7.6 40.4 15.28
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 40.4 0
vertex 7.6 40.4 15.28
vertex 2.8 40.4 15.28
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 45.2 0
vertex 2.8 45.2 0
vertex 2.8 45.2 15.28
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 45.2 0
vertex 2.8 45.2 15.28
vertex 7.6 45.2 15.28
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 45.2 0
vertex 2.8 40.4 0
vertex 2.8 40.4 15.28
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 45.2 0
vertex 2.8 40.4 15.28
vertex 2.8 45.2 15.28
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 40.4 0
vertex 7.6 45.2 0
vertex 7.6 45.2 15.28
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 40.4 0
vertex 7.6 45.2 15.28
vertex 7.6 40.4 15.28
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 40.4 0
vertex 8.4 45.2 0
vertex 13.2 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 40.4 0
vertex 13.2 45.2 0
vertex 13.2 40.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 40.4 11.32
vertex 13.2 40.4 11.32
vertex 13.2 45.2 11.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 40.4 11.32
vertex 13.2 45.2 11.32
vertex 8.4 45.2 11.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 40.4 0
vertex 13.2 40.4 0
vertex 13.2 40.4 11.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 40.4 0
vertex 13.2 40.4 11.32
vertex 8.4 40.4 11.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 45.2 0
vertex 8.4 45.2 0
vertex 8.4 45.2 11.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 45.2 0
vertex 8.4 45.2 11.32
vertex 13.2 45.2 11.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 45.2 0
vertex 8.4 40.4 0
vertex 8.4 40.4 11.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 45.2 0
vertex 8.4 40.4 11.32
vertex 8.4 45.2 11.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 40.4 0
vertex 13.2 45.2 0
vertex 13.2 45.2 11.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 40.4 0
vertex 13.2 45.2 11.32
vertex 13.2 40.4 11.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 34.8 0
vertex 2.8 39.6 0
vertex 7.6 39.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 34.8 0
vertex 7.6 39.6 0
vertex 7.6 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 34.8 11.16
vertex 7.6 34.8 11.16
vertex 7.6 39.6 11.16
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 34.8 11.16
vertex 7.6 39.6 11.16
vertex 2.8 39.6 11.16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 34.8 0
vertex 7.6 34.8 0
vertex 7.6 34.8 11.16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 34.8 0
vertex 7.6 34.8 11.16
vertex 2.8 34.8 11.16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 39.6 0
vertex 2.8 39.6 0
vertex 2.8 39.6 11.16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 39.6 0
vertex 2.8 39.6 11.16
vertex 7.6 39.6 11.16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 39.6 0
vertex 2.8 34.8 0
vertex 2.8 34.8 11.16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 39.6 0
vertex 2.8 34.8 11.16
vertex 2.8 39.6 11.16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 34.8 0
vertex 7.6 39.6 0
vertex 7.6 39.6 11.16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 34.8 0
vertex 7.6 39.6 11.16
vertex 7.6 34.8 11.16
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 34.8 0
vertex 8.4 39.6 0
vertex 13.2 39.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 34.8 0
vertex 13.2 39.6 0
vertex 13.2 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 34.8 8.28
vertex 13.2 34.8 8.28
vertex 13.2 39.6 8.28
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 34.8 8.28
vertex 13.2 39.6 8.28
vertex 8.4 39.6 8.28
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 34.8 0
vertex 13.2 34.8 0
vertex 13.2 34.8 8.28
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 34.8 0
vertex 13.2 34.8 8.28
vertex 8.4 34.8 8.28
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 39.6 0
vertex 8.4 39.6 0
vertex 8.4 39.6 8.28
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 39.6 0
vertex 8.4 39.6 8.28
vertex 13.2 39.6 8.28
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 39.6 0
vertex 8.4 34.8 0
vertex 8.4 34.8 8.28
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 39.6 0
vertex 8.4 34.8 8.28
vertex 8.4 39.6 8.28
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 34.8 0
vertex 13.2 39.6 0
vertex 13.2 39.6 8.28
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 34.8 0
vertex 13.2 39.6 8.28
vertex 13.2 34.8 8.28
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 18.8 0
vertex 2.8 29.2 0
vertex 13.2 29.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 18.8 0
vertex 13.2 29.2 0
vertex 13.2 18.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 18.8 25.76
vertex 13.2 18.8 25.76
vertex 13.2 29.2 25.76
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 18.8 25.76
vertex 13.2 29.2 25.76
vertex 2.8 29.2 25.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 18.8 0
vertex 13.2 18.8 0
vertex 13.2 18.8 25.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 18.8 0
vertex 13.2 18.8 25.76
vertex 2.8 18.8 25.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 29.2 0
vertex 2.8 29.2 0
vertex 2.8 29.2 25.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 29.2 0
vertex 2.8 29.2 25.76
vertex 13.2 29.2 25.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 29.2 0
vertex 2.8 18.8 0
vertex 2.8 18.8 25.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 29.2 0
vertex 2.8 18.8 25.76
vertex 2.8 29.2 25.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 18.8 0
vertex 13.2 29.2 0
vertex 13.2 29.2 25.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 18.8 0
vertex 13.2 29.2 25.76
vertex 13.2 18.8 25.76
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 8.4 0
vertex 2.8 13.2 0
vertex 7.6 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 8.4 0
vertex 7.6 13.2 0
vertex 7.6 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 8.4 44.32
vertex 7.6 8.4 44.32
vertex 7.6 13.2 44.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 8.4 44.32
vertex 7.6 13.2 44.32
vertex 2.8 13.2 44.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 8.4 0
vertex 7.6 8.4 0
vertex 7.6 8.4 44.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 8.4 0
vertex 7.6 8.4 44.32
vertex 2.8 8.4 44.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 13.2 0
vertex 2.8 13.2 0
vertex 2.8 13.2 44.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 13.2 0
vertex 2.8 13.2 44.32
vertex 7.6 13.2 44.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 13.2 0
vertex 2.8 8.4 0
vertex 2.8 8.4 44.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 13.2 0
vertex 2.8 8.4 44.32
vertex 2.8 13.2 44.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 8.4 0
vertex 7.6 13.2 0
vertex 7.6 13.2 44.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 8.4 0
vertex 7.6 13.2 44.32
vertex 7.6 8.4 44.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.76 9.36 44.32
vertex 3.76 12.24 44.32
vertex 6.64 12.24 44.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.76 9.36 44.32
vertex 6.64 12.24 44.32
vertex 6.64 9.36 44.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.76 9.36 57.6
vertex 6.64 9.36 57.6
vertex 6.64 12.24 57.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.76 9.36 57.6
vertex 6.64 12.24 57.6
vertex 3.76 12.24 57.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.76 9.36 44.32
vertex 6.64 9.36 44.32
vertex 6.64 9.36 57.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.76 9.36 44.32
vertex 6.64 9.36 57.6
vertex 3.76 9.36 57.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.64 12.24 44.32
vertex 3.76 12.24 44.32
vertex 3.76 12.24 57.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.64 12.24 44.32
vertex 3.76 12.24 57.6
vertex 6.64 12.24 57.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.76 12.24 44.32
vertex 3.76 9.36 44.32
vertex 3.76 9.36 57.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.76 12.24 44.32
vertex 3.76 9.36 57.6
vertex 3.76 12.24 57.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6.64 9.36 44.32
vertex 6.64 12.24 44.32
vertex 6.64 12.24 57.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6.64 9.36 44.32
vertex 6.64 12.24 57.6
vertex 6.64 9.36 57.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 8.4 0
vertex 8.4 13.2 0
vertex 13.2 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 8.4 0
vertex 13.2 13.2 0
vertex 13.2 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 8.4 41.56
vertex 13.2 8.4 41.56
vertex 13.2 13.2 41.56
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 8.4 41.56
vertex 13.2 13.2 41.56
vertex 8.4 13.2 41.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 8.4 0
vertex 13.2 8.4 0
vertex 13.2 8.4 41.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 8.4 0
vertex 13.2 8.4 41.56
vertex 8.4 8.4 41.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 13.2 0
vertex 8.4 13.2 0
vertex 8.4 13.2 41.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 13.2 0
vertex 8.4 13.2 41.56
vertex 13.2 13.2 41.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 13.2 0
vertex 8.4 8.4 0
vertex 8.4 8.4 41.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 13.2 0
vertex 8.4 8.4 41.56
vertex 8.4 13.2 41.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 8.4 0
vertex 13.2 13.2 0
vertex 13.2 13.2 41.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 8.4 0
vertex 13.2 13.2 41.56
vertex 13.2 8.4 41.56
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 2.8 0
vertex 2.8 7.6 0
vertex 7.6 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 2.8 0
vertex 7.6 7.6 0
vertex 7.6 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 2.8 24.72
vertex 7.6 2.8 24.72
vertex 7.6 7.6 24.72
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 2.8 24.72
vertex 7.6 7.6 24.72
vertex 2.8 7.6 24.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 2.8 0
vertex 7.6 2.8 0
vertex 7.6 2.8 24.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 2.8 0
vertex 7.6 2.8 24.72
vertex 2.8 2.8 24.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 7.6 0
vertex 2.8 7.6 0
vertex 2.8 7.6 24.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 7.6 0
vertex 2.8 7.6 24.72
vertex 7.6 7.6 24.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 7.6 0
vertex 2.8 2.8 0
vertex 2.8 2.8 24.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 7.6 0
vertex 2.8 2.8 24.72
vertex 2.8 7.6 24.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 2.8 0
vertex 7.6 7.6 0
vertex 7.6 7.6 24.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 2.8 0
vertex 7.6 7.6 24.72
vertex 7.6 2.8 24.72
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 2.8 0
vertex 8.4 7.6 0
vertex 13.2 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 2.8 0
vertex 13.2 7.6 0
vertex 13.2 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 2.8 19.56
vertex 13.2 2.8 19.56
vertex 13.2 7.6 19.56
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 2.8 19.56
vertex 13.2 7.6 19.56
vertex 8.4 7.6 19.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 2.8 0
vertex 13.2 2.8 0
vertex 13.2 2.8 19.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 2.8 0
vertex 13.2 2.8 19.56
vertex 8.4 2.8 19.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 7.6 0
vertex 8.4 7.6 0
vertex 8.4 7.6 19.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 7.6 0
vertex 8.4 7.6 19.56
vertex 13.2 7.6 19.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 7.6 0
vertex 8.4 2.8 0
vertex 8.4 2.8 19.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 7.6 0
vertex 8.4 2.8 19.56
vertex 8.4 7.6 19.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 2.8 0
vertex 13.2 7.6 0
vertex 13.2 7.6 19.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 2.8 0
vertex 13.2 7.6 19.56
vertex 13.2 2.8 19.56
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.2 -12.8 0
vertex 3.2 -3.2 0
vertex 12.8 -3.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.2 -12.8 0
vertex 12.8 -3.2 0
vertex 12.8 -12.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.2 -12.8 36
vertex 12.8 -12.8 36
vertex 12.8 -3.2 36
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3.2 -12.8 36
vertex 12.8 -3.2 36
vertex 3.2 -3.2 36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.2 -12.8 0
vertex 12.8 -12.8 0
vertex 12.8 -12.8 36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3.2 -12.8 0
vertex 12.8 -12.8 36
vertex 3.2 -12.8 36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12.8 -3.2 0
vertex 3.2 -3.2 0
vertex 3.2 -3.2 36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12.8 -3.2 0
vertex 3.2 -3.2 36
vertex 12.8 -3.2 36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.2 -3.2 0
vertex 3.2 -12.8 0
vertex 3.2 -12.8 36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3.2 -3.2 0
vertex 3.2 -12.8 36
vertex 3.2 -3.2 36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12.8 -12.8 0
vertex 12.8 -3.2 0
vertex 12.8 -3.2 36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12.8 -12.8 0
vertex 12.8 -3.2 36
vertex 12.8 -12.8 36
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.6 -11.4 36
vertex 4.6 -4.6 36
vertex 11.4 -4.6 36
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.6 -11.4 36
vertex 11.4 -4.6 36
vertex 11.4 -11.4 36
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.6 -11.4 68.4
vertex 11.4 -11.4 68.4
vertex 11.4 -4.6 68.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.6 -11.4 68.4
vertex 11.4 -4.6 68.4
vertex 4.6 -4.6 68.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.6 -11.4 36
vertex 11.4 -11.4 36
vertex 11.4 -11.4 68.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.6 -11.4 36
vertex 11.4 -11.4 68.4
vertex 4.6 -11.4 68.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.4 -4.6 36
vertex 4.6 -4.6 36
vertex 4.6 -4.6 68.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.4 -4.6 36
vertex 4.6 -4.6 68.4
vertex 11.4 -4.6 68.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.6 -4.6 36
vertex 4.6 -11.4 36
vertex 4.6 -11.4 68.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.6 -4.6 36
vertex 4.6 -11.4 68.4
vertex 4.6 -4.6 68.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.4 -11.4 36
vertex 11.4 -4.6 36
vertex 11.4 -4.6 68.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.4 -11.4 36
vertex 11.4 -4.6 68.4
vertex 11.4 -11.4 68.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6.2 -9.8 68.4
vertex 6.2 -6.2 68.4
vertex 9.8 -6.2 68.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6.2 -9.8 68.4
vertex 9.8 -6.2 68.4
vertex 9.8 -9.8 68.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.2 -9.8 93.6
vertex 9.8 -9.8 93.6
vertex 9.8 -6.2 93.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.2 -9.8 93.6
vertex 9.8 -6.2 93.6
vertex 6.2 -6.2 93.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.2 -9.8 68.4
vertex 9.8 -9.8 68.4
vertex 9.8 -9.8 93.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.2 -9.8 68.4
vertex 9.8 -9.8 93.6
vertex 6.2 -9.8 93.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.8 -6.2 68.4
vertex 6.2 -6.2 68.4
vertex 6.2 -6.2 93.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.8 -6.2 68.4
vertex 6.2 -6.2 93.6
vertex 9.8 -6.2 93.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.2 -6.2 68.4
vertex 6.2 -9.8 68.4
vertex 6.2 -9.8 93.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.2 -6.2 68.4
vertex 6.2 -9.8 93.6
vertex 6.2 -6.2 93.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.8 -9.8 68.4
vertex 9.8 -6.2 68.4
vertex 9.8 -6.2 93.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.8 -9.8 68.4
vertex 9.8 -6.2 93.6
vertex 9.8 -9.8 93.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.76 -8.24 93.6
vertex 7.76 -7.76 93.6
vertex 8.24 -7.76 93.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.76 -8.24 93.6
vertex 8.24 -7.76 93.6
vertex 8.24 -8.24 93.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7.76 -8.24 109.44
vertex 8.24 -8.24 109.44
vertex 8.24 -7.76 109.44
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7.76 -8.24 109.44
vertex 8.24 -7.76 109.44
vertex 7.76 -7.76 109.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7.76 -8.24 93.6
vertex 8.24 -8.24 93.6
vertex 8.24 -8.24 109.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7.76 -8.24 93.6
vertex 8.24 -8.24 109.44
vertex 7.76 -8.24 109.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.24 -7.76 93.6
vertex 7.76 -7.76 93.6
vertex 7.76 -7.76 109.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.24 -7.76 93.6
vertex 7.76 -7.76 109.44
vertex 8.24 -7.76 109.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7.76 -7.76 93.6
vertex 7.76 -8.24 93.6
vertex 7.76 -8.24 109.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7.76 -7.76 93.6
vertex 7.76 -8.24 109.44
vertex 7.76 -7.76 109.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8.24 -8.24 93.6
vertex 8.24 -7.76 93.6
vertex 8.24 -7.76 109.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8.24 -8.24 93.6
vertex 8.24 -7.76 109.44
vertex 8.24 -8.24 109.44
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 -23.6 0
vertex 2.8 -18.8 0
vertex 7.6 -18.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 -23.6 0
vertex 7.6 -18.8 0
vertex 7.6 -23.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 -23.6 5.72
vertex 7.6 -23.6 5.72
vertex 7.6 -18.8 5.72
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 -23.6 5.72
vertex 7.6 -18.8 5.72
vertex 2.8 -18.8 5.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 -23.6 0
vertex 7.6 -23.6 0
vertex 7.6 -23.6 5.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 -23.6 0
vertex 7.6 -23.6 5.72
vertex 2.8 -23.6 5.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 -18.8 0
vertex 2.8 -18.8 0
vertex 2.8 -18.8 5.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 -18.8 0
vertex 2.8 -18.8 5.72
vertex 7.6 -18.8 5.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 -18.8 0
vertex 2.8 -23.6 0
vertex 2.8 -23.6 5.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 -18.8 0
vertex 2.8 -23.6 5.72
vertex 2.8 -18.8 5.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 -23.6 0
vertex 7.6 -18.8 0
vertex 7.6 -18.8 5.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 -23.6 0
vertex 7.6 -18.8 5.72
vertex 7.6 -23.6 5.72
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 -23.6 0
vertex 8.4 -18.8 0
vertex 13.2 -18.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 -23.6 0
vertex 13.2 -18.8 0
vertex 13.2 -23.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 -23.6 18.64
vertex 13.2 -23.6 18.64
vertex 13.2 -18.8 18.64
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 -23.6 18.64
vertex 13.2 -18.8 18.64
vertex 8.4 -18.8 18.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 -23.6 0
vertex 13.2 -23.6 0
vertex 13.2 -23.6 18.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 -23.6 0
vertex 13.2 -23.6 18.64
vertex 8.4 -23.6 18.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 -18.8 0
vertex 8.4 -18.8 0
vertex 8.4 -18.8 18.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 -18.8 0
vertex 8.4 -18.8 18.64
vertex 13.2 -18.8 18.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 -18.8 0
vertex 8.4 -23.6 0
vertex 8.4 -23.6 18.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 -18.8 0
vertex 8.4 -23.6 18.64
vertex 8.4 -18.8 18.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 -23.6 0
vertex 13.2 -18.8 0
vertex 13.2 -18.8 18.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 -23.6 0
vertex 13.2 -18.8 18.64
vertex 13.2 -23.6 18.64
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 -29.2 0
vertex 2.8 -24.4 0
vertex 7.6 -24.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.8 -29.2 0
vertex 7.6 -24.4 0
vertex 7.6 -29.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 -29.2 18.36
vertex 7.6 -29.2 18.36
vertex 7.6 -24.4 18.36
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.8 -29.2 18.36
vertex 7.6 -24.4 18.36
vertex 2.8 -24.4 18.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 -29.2 0
vertex 7.6 -29.2 0
vertex 7.6 -29.2 18.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.8 -29.2 0
vertex 7.6 -29.2 18.36
vertex 2.8 -29.2 18.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 -24.4 0
vertex 2.8 -24.4 0
vertex 2.8 -24.4 18.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.6 -24.4 0
vertex 2.8 -24.4 18.36
vertex 7.6 -24.4 18.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 -24.4 0
vertex 2.8 -29.2 0
vertex 2.8 -29.2 18.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.8 -24.4 0
vertex 2.8 -29.2 18.36
vertex 2.8 -24.4 18.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 -29.2 0
vertex 7.6 -24.4 0
vertex 7.6 -24.4 18.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.6 -29.2 0
vertex 7.6 -24.4 18.36
vertex 7.6 -29.2 18.36
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 -29.2 0
vertex 8.4 -24.4 0
vertex 13.2 -24.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.4 -29.2 0
vertex 13.2 -24.4 0
vertex 13.2 -29.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 -29.2 19.48
vertex 13.2 -29.2 19.48
vertex 13.2 -24.4 19.48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.4 -29.2 19.48
vertex 13.2 -24.4 19.48
vertex 8.4 -24.4 19.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 -29.2 0
vertex 13.2 -29.2 0
vertex 13.2 -29.2 19.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.4 -29.2 0
vertex 13.2 -29.2 19.48
vertex 8.4 -29.2 19.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 -24.4 0
vertex 8.4 -24.4 0
vertex 8.4 -24.4 19.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 13.2 -24.4 0
vertex 8.4 -24.4 19.48
vertex 13.2 -24.4 19.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 -24.4 0
vertex 8.4 -29.2 0
vertex 8.4 -29.2 19.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.4 -24.4 0
vertex 8.4 -29.2 19.48
vertex 8.4 -24.4 19.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 -29.2 0
vertex 13.2 -24.4 0
vertex 13.2 -24.4 19.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 13.2 -29.2 0
vertex 13.2 -24.4 19.48
vertex 13.2 -29.2 19.48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 40.4 0
vertex 18.8 45.2 0
vertex 29.2 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 40.4 0
vertex 29.2 45.2 0
vertex 29.2 40.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 40.4 7.32
vertex 29.2 40.4 7.32
vertex 29.2 45.2 7.32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 40.4 7.32
vertex 29.2 45.2 7.32
vertex 18.8 45.2 7.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 40.4 0
vertex 29.2 40.4 0
vertex 29.2 40.4 7.32
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 40.4 0
vertex 29.2 40.4 7.32
vertex 18.8 40.4 7.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 45.2 0
vertex 18.8 45.2 0
vertex 18.8 45.2 7.32
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 45.2 0
vertex 18.8 45.2 7.32
vertex 29.2 45.2 7.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 45.2 0
vertex 18.8 40.4 0
vertex 18.8 40.4 7.32
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 45.2 0
vertex 18.8 40.4 7.32
vertex 18.8 45.2 7.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 40.4 0
vertex 29.2 45.2 0
vertex 29.2 45.2 7.32
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 40.4 0
vertex 29.2 45.2 7.32
vertex 29.2 40.4 7.32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 34.8 0
vertex 18.8 39.6 0
vertex 29.2 39.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 34.8 0
vertex 29.2 39.6 0
vertex 29.2 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 34.8 4.96
vertex 29.2 34.8 4.96
vertex 29.2 39.6 4.96
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 34.8 4.96
vertex 29.2 39.6 4.96
vertex 18.8 39.6 4.96
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 34.8 0
vertex 29.2 34.8 0
vertex 29.2 34.8 4.96
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 34.8 0
vertex 29.2 34.8 4.96
vertex 18.8 34.8 4.96
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 39.6 0
vertex 18.8 39.6 0
vertex 18.8 39.6 4.96
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 39.6 0
vertex 18.8 39.6 4.96
vertex 29.2 39.6 4.96
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 39.6 0
vertex 18.8 34.8 0
vertex 18.8 34.8 4.96
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 39.6 0
vertex 18.8 34.8 4.96
vertex 18.8 39.6 4.96
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 34.8 0
vertex 29.2 39.6 0
vertex 29.2 39.6 4.96
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 34.8 0
vertex 29.2 39.6 4.96
vertex 29.2 34.8 4.96
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 24.4 0
vertex 18.8 29.2 0
vertex 29.2 29.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 24.4 0
vertex 29.2 29.2 0
vertex 29.2 24.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 24.4 14.72
vertex 29.2 24.4 14.72
vertex 29.2 29.2 14.72
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 24.4 14.72
vertex 29.2 29.2 14.72
vertex 18.8 29.2 14.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 24.4 0
vertex 29.2 24.4 0
vertex 29.2 24.4 14.72
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 24.4 0
vertex 29.2 24.4 14.72
vertex 18.8 24.4 14.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 29.2 0
vertex 18.8 29.2 0
vertex 18.8 29.2 14.72
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 29.2 0
vertex 18.8 29.2 14.72
vertex 29.2 29.2 14.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 29.2 0
vertex 18.8 24.4 0
vertex 18.8 24.4 14.72
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 29.2 0
vertex 18.8 24.4 14.72
vertex 18.8 29.2 14.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 24.4 0
vertex 29.2 29.2 0
vertex 29.2 29.2 14.72
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 24.4 0
vertex 29.2 29.2 14.72
vertex 29.2 24.4 14.72
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 18.8 0
vertex 18.8 23.6 0
vertex 29.2 23.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 18.8 0
vertex 29.2 23.6 0
vertex 29.2 18.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 18.8 13.2
vertex 29.2 18.8 13.2
vertex 29.2 23.6 13.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 18.8 13.2
vertex 29.2 23.6 13.2
vertex 18.8 23.6 13.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 18.8 0
vertex 29.2 18.8 0
vertex 29.2 18.8 13.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 18.8 0
vertex 29.2 18.8 13.2
vertex 18.8 18.8 13.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 23.6 0
vertex 18.8 23.6 0
vertex 18.8 23.6 13.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 23.6 0
vertex 18.8 23.6 13.2
vertex 29.2 23.6 13.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 23.6 0
vertex 18.8 18.8 0
vertex 18.8 18.8 13.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 23.6 0
vertex 18.8 18.8 13.2
vertex 18.8 23.6 13.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 18.8 0
vertex 29.2 23.6 0
vertex 29.2 23.6 13.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 18.8 0
vertex 29.2 23.6 13.2
vertex 29.2 18.8 13.2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 8.4 0
vertex 18.8 13.2 0
vertex 29.2 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 8.4 0
vertex 29.2 13.2 0
vertex 29.2 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 8.4 13.56
vertex 29.2 8.4 13.56
vertex 29.2 13.2 13.56
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 8.4 13.56
vertex 29.2 13.2 13.56
vertex 18.8 13.2 13.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 8.4 0
vertex 29.2 8.4 0
vertex 29.2 8.4 13.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 8.4 0
vertex 29.2 8.4 13.56
vertex 18.8 8.4 13.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 13.2 0
vertex 18.8 13.2 0
vertex 18.8 13.2 13.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 13.2 0
vertex 18.8 13.2 13.56
vertex 29.2 13.2 13.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 13.2 0
vertex 18.8 8.4 0
vertex 18.8 8.4 13.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 13.2 0
vertex 18.8 8.4 13.56
vertex 18.8 13.2 13.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 8.4 0
vertex 29.2 13.2 0
vertex 29.2 13.2 13.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 8.4 0
vertex 29.2 13.2 13.56
vertex 29.2 8.4 13.56
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 2.8 0
vertex 18.8 7.6 0
vertex 29.2 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 2.8 0
vertex 29.2 7.6 0
vertex 29.2 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 2.8 21.88
vertex 29.2 2.8 21.88
vertex 29.2 7.6 21.88
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 2.8 21.88
vertex 29.2 7.6 21.88
vertex 18.8 7.6 21.88
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 2.8 0
vertex 29.2 2.8 0
vertex 29.2 2.8 21.88
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 2.8 0
vertex 29.2 2.8 21.88
vertex 18.8 2.8 21.88
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 7.6 0
vertex 18.8 7.6 0
vertex 18.8 7.6 21.88
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 7.6 0
vertex 18.8 7.6 21.88
vertex 29.2 7.6 21.88
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 7.6 0
vertex 18.8 2.8 0
vertex 18.8 2.8 21.88
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 7.6 0
vertex 18.8 2.8 21.88
vertex 18.8 7.6 21.88
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 2.8 0
vertex 29.2 7.6 0
vertex 29.2 7.6 21.88
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 2.8 0
vertex 29.2 7.6 21.88
vertex 29.2 2.8 21.88
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -7.6 0
vertex 18.8 -2.8 0
vertex 29.2 -2.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -7.6 0
vertex 29.2 -2.8 0
vertex 29.2 -7.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -7.6 25
vertex 29.2 -7.6 25
vertex 29.2 -2.8 25
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -7.6 25
vertex 29.2 -2.8 25
vertex 18.8 -2.8 25
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -7.6 0
vertex 29.2 -7.6 0
vertex 29.2 -7.6 25
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -7.6 0
vertex 29.2 -7.6 25
vertex 18.8 -7.6 25
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -2.8 0
vertex 18.8 -2.8 0
vertex 18.8 -2.8 25
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -2.8 0
vertex 18.8 -2.8 25
vertex 29.2 -2.8 25
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -2.8 0
vertex 18.8 -7.6 0
vertex 18.8 -7.6 25
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -2.8 0
vertex 18.8 -7.6 25
vertex 18.8 -2.8 25
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -7.6 0
vertex 29.2 -2.8 0
vertex 29.2 -2.8 25
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -7.6 0
vertex 29.2 -2.8 25
vertex 29.2 -7.6 25
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -13.2 0
vertex 18.8 -8.4 0
vertex 29.2 -8.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -13.2 0
vertex 29.2 -8.4 0
vertex 29.2 -13.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -13.2 10.44
vertex 29.2 -13.2 10.44
vertex 29.2 -8.4 10.44
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -13.2 10.44
vertex 29.2 -8.4 10.44
vertex 18.8 -8.4 10.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -13.2 0
vertex 29.2 -13.2 0
vertex 29.2 -13.2 10.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -13.2 0
vertex 29.2 -13.2 10.44
vertex 18.8 -13.2 10.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -8.4 0
vertex 18.8 -8.4 0
vertex 18.8 -8.4 10.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -8.4 0
vertex 18.8 -8.4 10.44
vertex 29.2 -8.4 10.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -8.4 0
vertex 18.8 -13.2 0
vertex 18.8 -13.2 10.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -8.4 0
vertex 18.8 -13.2 10.44
vertex 18.8 -8.4 10.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -13.2 0
vertex 29.2 -8.4 0
vertex 29.2 -8.4 10.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -13.2 0
vertex 29.2 -8.4 10.44
vertex 29.2 -13.2 10.44
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -23.6 0
vertex 18.8 -18.8 0
vertex 23.6 -18.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -23.6 0
vertex 23.6 -18.8 0
vertex 23.6 -23.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -23.6 7.08
vertex 23.6 -23.6 7.08
vertex 23.6 -18.8 7.08
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -23.6 7.08
vertex 23.6 -18.8 7.08
vertex 18.8 -18.8 7.08
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -23.6 0
vertex 23.6 -23.6 0
vertex 23.6 -23.6 7.08
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -23.6 0
vertex 23.6 -23.6 7.08
vertex 18.8 -23.6 7.08
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.6 -18.8 0
vertex 18.8 -18.8 0
vertex 18.8 -18.8 7.08
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.6 -18.8 0
vertex 18.8 -18.8 7.08
vertex 23.6 -18.8 7.08
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -18.8 0
vertex 18.8 -23.6 0
vertex 18.8 -23.6 7.08
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -18.8 0
vertex 18.8 -23.6 7.08
vertex 18.8 -18.8 7.08
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.6 -23.6 0
vertex 23.6 -18.8 0
vertex 23.6 -18.8 7.08
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.6 -23.6 0
vertex 23.6 -18.8 7.08
vertex 23.6 -23.6 7.08
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 24.4 -23.6 0
vertex 24.4 -18.8 0
vertex 29.2 -18.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 24.4 -23.6 0
vertex 29.2 -18.8 0
vertex 29.2 -23.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24.4 -23.6 15
vertex 29.2 -23.6 15
vertex 29.2 -18.8 15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24.4 -23.6 15
vertex 29.2 -18.8 15
vertex 24.4 -18.8 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24.4 -23.6 0
vertex 29.2 -23.6 0
vertex 29.2 -23.6 15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24.4 -23.6 0
vertex 29.2 -23.6 15
vertex 24.4 -23.6 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -18.8 0
vertex 24.4 -18.8 0
vertex 24.4 -18.8 15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -18.8 0
vertex 24.4 -18.8 15
vertex 29.2 -18.8 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24.4 -18.8 0
vertex 24.4 -23.6 0
vertex 24.4 -23.6 15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24.4 -18.8 0
vertex 24.4 -23.6 15
vertex 24.4 -18.8 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -23.6 0
vertex 29.2 -18.8 0
vertex 29.2 -18.8 15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -23.6 0
vertex 29.2 -18.8 15
vertex 29.2 -23.6 15
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -29.2 0
vertex 18.8 -24.4 0
vertex 23.6 -24.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -29.2 0
vertex 23.6 -24.4 0
vertex 23.6 -29.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -29.2 6.2
vertex 23.6 -29.2 6.2
vertex 23.6 -24.4 6.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -29.2 6.2
vertex 23.6 -24.4 6.2
vertex 18.8 -24.4 6.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -29.2 0
vertex 23.6 -29.2 0
vertex 23.6 -29.2 6.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -29.2 0
vertex 23.6 -29.2 6.2
vertex 18.8 -29.2 6.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.6 -24.4 0
vertex 18.8 -24.4 0
vertex 18.8 -24.4 6.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 23.6 -24.4 0
vertex 18.8 -24.4 6.2
vertex 23.6 -24.4 6.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -24.4 0
vertex 18.8 -29.2 0
vertex 18.8 -29.2 6.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -24.4 0
vertex 18.8 -29.2 6.2
vertex 18.8 -24.4 6.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.6 -29.2 0
vertex 23.6 -24.4 0
vertex 23.6 -24.4 6.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 23.6 -29.2 0
vertex 23.6 -24.4 6.2
vertex 23.6 -29.2 6.2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 24.4 -29.2 0
vertex 24.4 -24.4 0
vertex 29.2 -24.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 24.4 -29.2 0
vertex 29.2 -24.4 0
vertex 29.2 -29.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24.4 -29.2 17.48
vertex 29.2 -29.2 17.48
vertex 29.2 -24.4 17.48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24.4 -29.2 17.48
vertex 29.2 -24.4 17.48
vertex 24.4 -24.4 17.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24.4 -29.2 0
vertex 29.2 -29.2 0
vertex 29.2 -29.2 17.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24.4 -29.2 0
vertex 29.2 -29.2 17.48
vertex 24.4 -29.2 17.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -24.4 0
vertex 24.4 -24.4 0
vertex 24.4 -24.4 17.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -24.4 0
vertex 24.4 -24.4 17.48
vertex 29.2 -24.4 17.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24.4 -24.4 0
vertex 24.4 -29.2 0
vertex 24.4 -29.2 17.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24.4 -24.4 0
vertex 24.4 -29.2 17.48
vertex 24.4 -24.4 17.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -29.2 0
vertex 29.2 -24.4 0
vertex 29.2 -24.4 17.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -29.2 0
vertex 29.2 -24.4 17.48
vertex 29.2 -29.2 17.48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -39.6 0
vertex 18.8 -34.8 0
vertex 29.2 -34.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -39.6 0
vertex 29.2 -34.8 0
vertex 29.2 -39.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -39.6 14.16
vertex 29.2 -39.6 14.16
vertex 29.2 -34.8 14.16
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -39.6 14.16
vertex 29.2 -34.8 14.16
vertex 18.8 -34.8 14.16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -39.6 0
vertex 29.2 -39.6 0
vertex 29.2 -39.6 14.16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -39.6 0
vertex 29.2 -39.6 14.16
vertex 18.8 -39.6 14.16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -34.8 0
vertex 18.8 -34.8 0
vertex 18.8 -34.8 14.16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -34.8 0
vertex 18.8 -34.8 14.16
vertex 29.2 -34.8 14.16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -34.8 0
vertex 18.8 -39.6 0
vertex 18.8 -39.6 14.16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -34.8 0
vertex 18.8 -39.6 14.16
vertex 18.8 -34.8 14.16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -39.6 0
vertex 29.2 -34.8 0
vertex 29.2 -34.8 14.16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -39.6 0
vertex 29.2 -34.8 14.16
vertex 29.2 -39.6 14.16
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -45.2 0
vertex 18.8 -40.4 0
vertex 29.2 -40.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18.8 -45.2 0
vertex 29.2 -40.4 0
vertex 29.2 -45.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -45.2 5.76
vertex 29.2 -45.2 5.76
vertex 29.2 -40.4 5.76
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18.8 -45.2 5.76
vertex 29.2 -40.4 5.76
vertex 18.8 -40.4 5.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -45.2 0
vertex 29.2 -45.2 0
vertex 29.2 -45.2 5.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 18.8 -45.2 0
vertex 29.2 -45.2 5.76
vertex 18.8 -45.2 5.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -40.4 0
vertex 18.8 -40.4 0
vertex 18.8 -40.4 5.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 29.2 -40.4 0
vertex 18.8 -40.4 5.76
vertex 29.2 -40.4 5.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -40.4 0
vertex 18.8 -45.2 0
vertex 18.8 -45.2 5.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 18.8 -40.4 0
vertex 18.8 -45.2 5.76
vertex 18.8 -40.4 5.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -45.2 0
vertex 29.2 -40.4 0
vertex 29.2 -40.4 5.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 29.2 -45.2 0
vertex 29.2 -40.4 5.76
vertex 29.2 -45.2 5.76
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 40.4 0
vertex 34.8 45.2 0
vertex 39.6 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 40.4 0
vertex 39.6 45.2 0
vertex 39.6 40.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 40.4 6.6
vertex 39.6 40.4 6.6
vertex 39.6 45.2 6.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 40.4 6.6
vertex 39.6 45.2 6.6
vertex 34.8 45.2 6.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 40.4 0
vertex 39.6 40.4 0
vertex 39.6 40.4 6.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 40.4 0
vertex 39.6 40.4 6.6
vertex 34.8 40.4 6.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 45.2 0
vertex 34.8 45.2 0
vertex 34.8 45.2 6.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 45.2 0
vertex 34.8 45.2 6.6
vertex 39.6 45.2 6.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 45.2 0
vertex 34.8 40.4 0
vertex 34.8 40.4 6.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 45.2 0
vertex 34.8 40.4 6.6
vertex 34.8 45.2 6.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 40.4 0
vertex 39.6 45.2 0
vertex 39.6 45.2 6.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 40.4 0
vertex 39.6 45.2 6.6
vertex 39.6 40.4 6.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 40.4 0
vertex 40.4 45.2 0
vertex 45.2 45.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 40.4 0
vertex 45.2 45.2 0
vertex 45.2 40.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 40.4 5.2
vertex 45.2 40.4 5.2
vertex 45.2 45.2 5.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 40.4 5.2
vertex 45.2 45.2 5.2
vertex 40.4 45.2 5.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 40.4 0
vertex 45.2 40.4 0
vertex 45.2 40.4 5.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 40.4 0
vertex 45.2 40.4 5.2
vertex 40.4 40.4 5.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 45.2 0
vertex 40.4 45.2 0
vertex 40.4 45.2 5.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 45.2 0
vertex 40.4 45.2 5.2
vertex 45.2 45.2 5.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 45.2 0
vertex 40.4 40.4 0
vertex 40.4 40.4 5.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 45.2 0
vertex 40.4 40.4 5.2
vertex 40.4 45.2 5.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 40.4 0
vertex 45.2 45.2 0
vertex 45.2 45.2 5.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 40.4 0
vertex 45.2 45.2 5.2
vertex 45.2 40.4 5.2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 34.8 0
vertex 34.8 39.6 0
vertex 39.6 39.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 34.8 0
vertex 39.6 39.6 0
vertex 39.6 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 34.8 5
vertex 39.6 34.8 5
vertex 39.6 39.6 5
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 34.8 5
vertex 39.6 39.6 5
vertex 34.8 39.6 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 34.8 0
vertex 39.6 34.8 0
vertex 39.6 34.8 5
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 34.8 0
vertex 39.6 34.8 5
vertex 34.8 34.8 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 39.6 0
vertex 34.8 39.6 0
vertex 34.8 39.6 5
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 39.6 0
vertex 34.8 39.6 5
vertex 39.6 39.6 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 39.6 0
vertex 34.8 34.8 0
vertex 34.8 34.8 5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 39.6 0
vertex 34.8 34.8 5
vertex 34.8 39.6 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 34.8 0
vertex 39.6 39.6 0
vertex 39.6 39.6 5
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 34.8 0
vertex 39.6 39.6 5
vertex 39.6 34.8 5
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 34.8 0
vertex 40.4 39.6 0
vertex 45.2 39.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 34.8 0
vertex 45.2 39.6 0
vertex 45.2 34.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 34.8 11.64
vertex 45.2 34.8 11.64
vertex 45.2 39.6 11.64
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 34.8 11.64
vertex 45.2 39.6 11.64
vertex 40.4 39.6 11.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 34.8 0
vertex 45.2 34.8 0
vertex 45.2 34.8 11.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 34.8 0
vertex 45.2 34.8 11.64
vertex 40.4 34.8 11.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 39.6 0
vertex 40.4 39.6 0
vertex 40.4 39.6 11.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 39.6 0
vertex 40.4 39.6 11.64
vertex 45.2 39.6 11.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 39.6 0
vertex 40.4 34.8 0
vertex 40.4 34.8 11.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 39.6 0
vertex 40.4 34.8 11.64
vertex 40.4 39.6 11.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 34.8 0
vertex 45.2 39.6 0
vertex 45.2 39.6 11.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 34.8 0
vertex 45.2 39.6 11.64
vertex 45.2 34.8 11.64
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 18.8 0
vertex 34.8 29.2 0
vertex 45.2 29.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 18.8 0
vertex 45.2 29.2 0
vertex 45.2 18.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 18.8 6.48
vertex 45.2 18.8 6.48
vertex 45.2 29.2 6.48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 18.8 6.48
vertex 45.2 29.2 6.48
vertex 34.8 29.2 6.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 18.8 0
vertex 45.2 18.8 0
vertex 45.2 18.8 6.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 18.8 0
vertex 45.2 18.8 6.48
vertex 34.8 18.8 6.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 29.2 0
vertex 34.8 29.2 0
vertex 34.8 29.2 6.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 29.2 0
vertex 34.8 29.2 6.48
vertex 45.2 29.2 6.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 29.2 0
vertex 34.8 18.8 0
vertex 34.8 18.8 6.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 29.2 0
vertex 34.8 18.8 6.48
vertex 34.8 29.2 6.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 18.8 0
vertex 45.2 29.2 0
vertex 45.2 29.2 6.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 18.8 0
vertex 45.2 29.2 6.48
vertex 45.2 18.8 6.48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 8.4 0
vertex 34.8 13.2 0
vertex 39.6 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 8.4 0
vertex 39.6 13.2 0
vertex 39.6 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 8.4 5.84
vertex 39.6 8.4 5.84
vertex 39.6 13.2 5.84
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 8.4 5.84
vertex 39.6 13.2 5.84
vertex 34.8 13.2 5.84
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 8.4 0
vertex 39.6 8.4 0
vertex 39.6 8.4 5.84
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 8.4 0
vertex 39.6 8.4 5.84
vertex 34.8 8.4 5.84
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 13.2 0
vertex 34.8 13.2 0
vertex 34.8 13.2 5.84
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 13.2 0
vertex 34.8 13.2 5.84
vertex 39.6 13.2 5.84
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 13.2 0
vertex 34.8 8.4 0
vertex 34.8 8.4 5.84
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 13.2 0
vertex 34.8 8.4 5.84
vertex 34.8 13.2 5.84
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 8.4 0
vertex 39.6 13.2 0
vertex 39.6 13.2 5.84
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 8.4 0
vertex 39.6 13.2 5.84
vertex 39.6 8.4 5.84
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 8.4 0
vertex 40.4 13.2 0
vertex 45.2 13.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 8.4 0
vertex 45.2 13.2 0
vertex 45.2 8.4 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 8.4 11.68
vertex 45.2 8.4 11.68
vertex 45.2 13.2 11.68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 8.4 11.68
vertex 45.2 13.2 11.68
vertex 40.4 13.2 11.68
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 8.4 0
vertex 45.2 8.4 0
vertex 45.2 8.4 11.68
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 8.4 0
vertex 45.2 8.4 11.68
vertex 40.4 8.4 11.68
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 13.2 0
vertex 40.4 13.2 0
vertex 40.4 13.2 11.68
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 13.2 0
vertex 40.4 13.2 11.68
vertex 45.2 13.2 11.68
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 13.2 0
vertex 40.4 8.4 0
vertex 40.4 8.4 11.68
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 13.2 0
vertex 40.4 8.4 11.68
vertex 40.4 13.2 11.68
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 8.4 0
vertex 45.2 13.2 0
vertex 45.2 13.2 11.68
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 8.4 0
vertex 45.2 13.2 11.68
vertex 45.2 8.4 11.68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 2.8 0
vertex 34.8 7.6 0
vertex 39.6 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 2.8 0
vertex 39.6 7.6 0
vertex 39.6 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 2.8 16.8
vertex 39.6 2.8 16.8
vertex 39.6 7.6 16.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 2.8 16.8
vertex 39.6 7.6 16.8
vertex 34.8 7.6 16.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 2.8 0
vertex 39.6 2.8 0
vertex 39.6 2.8 16.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 2.8 0
vertex 39.6 2.8 16.8
vertex 34.8 2.8 16.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 7.6 0
vertex 34.8 7.6 0
vertex 34.8 7.6 16.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 7.6 0
vertex 34.8 7.6 16.8
vertex 39.6 7.6 16.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 7.6 0
vertex 34.8 2.8 0
vertex 34.8 2.8 16.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 7.6 0
vertex 34.8 2.8 16.8
vertex 34.8 7.6 16.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 2.8 0
vertex 39.6 7.6 0
vertex 39.6 7.6 16.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 2.8 0
vertex 39.6 7.6 16.8
vertex 39.6 2.8 16.8
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 2.8 0
vertex 40.4 7.6 0
vertex 45.2 7.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 2.8 0
vertex 45.2 7.6 0
vertex 45.2 2.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 2.8 3.36
vertex 45.2 2.8 3.36
vertex 45.2 7.6 3.36
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 2.8 3.36
vertex 45.2 7.6 3.36
vertex 40.4 7.6 3.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 2.8 0
vertex 45.2 2.8 0
vertex 45.2 2.8 3.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 2.8 0
vertex 45.2 2.8 3.36
vertex 40.4 2.8 3.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 7.6 0
vertex 40.4 7.6 0
vertex 40.4 7.6 3.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 7.6 0
vertex 40.4 7.6 3.36
vertex 45.2 7.6 3.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 7.6 0
vertex 40.4 2.8 0
vertex 40.4 2.8 3.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 7.6 0
vertex 40.4 2.8 3.36
vertex 40.4 7.6 3.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 2.8 0
vertex 45.2 7.6 0
vertex 45.2 7.6 3.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 2.8 0
vertex 45.2 7.6 3.36
vertex 45.2 2.8 3.36
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -13.2 0
vertex 34.8 -2.8 0
vertex 45.2 -2.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -13.2 0
vertex 45.2 -2.8 0
vertex 45.2 -13.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -13.2 13.44
vertex 45.2 -13.2 13.44
vertex 45.2 -2.8 13.44
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -13.2 13.44
vertex 45.2 -2.8 13.44
vertex 34.8 -2.8 13.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -13.2 0
vertex 45.2 -13.2 0
vertex 45.2 -13.2 13.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -13.2 0
vertex 45.2 -13.2 13.44
vertex 34.8 -13.2 13.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -2.8 0
vertex 34.8 -2.8 0
vertex 34.8 -2.8 13.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -2.8 0
vertex 34.8 -2.8 13.44
vertex 45.2 -2.8 13.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -2.8 0
vertex 34.8 -13.2 0
vertex 34.8 -13.2 13.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -2.8 0
vertex 34.8 -13.2 13.44
vertex 34.8 -2.8 13.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -13.2 0
vertex 45.2 -2.8 0
vertex 45.2 -2.8 13.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -13.2 0
vertex 45.2 -2.8 13.44
vertex 45.2 -13.2 13.44
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -23.6 0
vertex 34.8 -18.8 0
vertex 39.6 -18.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -23.6 0
vertex 39.6 -18.8 0
vertex 39.6 -23.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -23.6 3.48
vertex 39.6 -23.6 3.48
vertex 39.6 -18.8 3.48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -23.6 3.48
vertex 39.6 -18.8 3.48
vertex 34.8 -18.8 3.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -23.6 0
vertex 39.6 -23.6 0
vertex 39.6 -23.6 3.48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -23.6 0
vertex 39.6 -23.6 3.48
vertex 34.8 -23.6 3.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 -18.8 0
vertex 34.8 -18.8 0
vertex 34.8 -18.8 3.48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 -18.8 0
vertex 34.8 -18.8 3.48
vertex 39.6 -18.8 3.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -18.8 0
vertex 34.8 -23.6 0
vertex 34.8 -23.6 3.48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -18.8 0
vertex 34.8 -23.6 3.48
vertex 34.8 -18.8 3.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 -23.6 0
vertex 39.6 -18.8 0
vertex 39.6 -18.8 3.48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 -23.6 0
vertex 39.6 -18.8 3.48
vertex 39.6 -23.6 3.48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 -23.6 0
vertex 40.4 -18.8 0
vertex 45.2 -18.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 -23.6 0
vertex 45.2 -18.8 0
vertex 45.2 -23.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 -23.6 2.76
vertex 45.2 -23.6 2.76
vertex 45.2 -18.8 2.76
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 -23.6 2.76
vertex 45.2 -18.8 2.76
vertex 40.4 -18.8 2.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 -23.6 0
vertex 45.2 -23.6 0
vertex 45.2 -23.6 2.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 -23.6 0
vertex 45.2 -23.6 2.76
vertex 40.4 -23.6 2.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -18.8 0
vertex 40.4 -18.8 0
vertex 40.4 -18.8 2.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -18.8 0
vertex 40.4 -18.8 2.76
vertex 45.2 -18.8 2.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 -18.8 0
vertex 40.4 -23.6 0
vertex 40.4 -23.6 2.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 -18.8 0
vertex 40.4 -23.6 2.76
vertex 40.4 -18.8 2.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -23.6 0
vertex 45.2 -18.8 0
vertex 45.2 -18.8 2.76
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -23.6 0
vertex 45.2 -18.8 2.76
vertex 45.2 -23.6 2.76
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -29.2 0
vertex 34.8 -24.4 0
vertex 39.6 -24.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -29.2 0
vertex 39.6 -24.4 0
vertex 39.6 -29.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -29.2 11.12
vertex 39.6 -29.2 11.12
vertex 39.6 -24.4 11.12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -29.2 11.12
vertex 39.6 -24.4 11.12
vertex 34.8 -24.4 11.12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -29.2 0
vertex 39.6 -29.2 0
vertex 39.6 -29.2 11.12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -29.2 0
vertex 39.6 -29.2 11.12
vertex 34.8 -29.2 11.12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 -24.4 0
vertex 34.8 -24.4 0
vertex 34.8 -24.4 11.12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 39.6 -24.4 0
vertex 34.8 -24.4 11.12
vertex 39.6 -24.4 11.12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -24.4 0
vertex 34.8 -29.2 0
vertex 34.8 -29.2 11.12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -24.4 0
vertex 34.8 -29.2 11.12
vertex 34.8 -24.4 11.12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 -29.2 0
vertex 39.6 -24.4 0
vertex 39.6 -24.4 11.12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 39.6 -29.2 0
vertex 39.6 -24.4 11.12
vertex 39.6 -29.2 11.12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 -29.2 0
vertex 40.4 -24.4 0
vertex 45.2 -24.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40.4 -29.2 0
vertex 45.2 -24.4 0
vertex 45.2 -29.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 -29.2 5.6
vertex 45.2 -29.2 5.6
vertex 45.2 -24.4 5.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40.4 -29.2 5.6
vertex 45.2 -24.4 5.6
vertex 40.4 -24.4 5.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 -29.2 0
vertex 45.2 -29.2 0
vertex 45.2 -29.2 5.6
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40.4 -29.2 0
vertex 45.2 -29.2 5.6
vertex 40.4 -29.2 5.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -24.4 0
vertex 40.4 -24.4 0
vertex 40.4 -24.4 5.6
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -24.4 0
vertex 40.4 -24.4 5.6
vertex 45.2 -24.4 5.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 -24.4 0
vertex 40.4 -29.2 0
vertex 40.4 -29.2 5.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40.4 -24.4 0
vertex 40.4 -29.2 5.6
vertex 40.4 -24.4 5.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -29.2 0
vertex 45.2 -24.4 0
vertex 45.2 -24.4 5.6
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -29.2 0
vertex 45.2 -24.4 5.6
vertex 45.2 -29.2 5.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -39.6 0
vertex 34.8 -34.8 0
vertex 45.2 -34.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -39.6 0
vertex 45.2 -34.8 0
vertex 45.2 -39.6 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -39.6 9.4
vertex 45.2 -39.6 9.4
vertex 45.2 -34.8 9.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -39.6 9.4
vertex 45.2 -34.8 9.4
vertex 34.8 -34.8 9.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -39.6 0
vertex 45.2 -39.6 0
vertex 45.2 -39.6 9.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -39.6 0
vertex 45.2 -39.6 9.4
vertex 34.8 -39.6 9.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -34.8 0
vertex 34.8 -34.8 0
vertex 34.8 -34.8 9.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -34.8 0
vertex 34.8 -34.8 9.4
vertex 45.2 -34.8 9.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -34.8 0
vertex 34.8 -39.6 0
vertex 34.8 -39.6 9.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -34.8 0
vertex 34.8 -39.6 9.4
vertex 34.8 -34.8 9.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -39.6 0
vertex 45.2 -34.8 0
vertex 45.2 -34.8 9.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -39.6 0
vertex 45.2 -34.8 9.4
vertex 45.2 -39.6 9.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -45.2 0
vertex 34.8 -40.4 0
vertex 45.2 -40.4 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34.8 -45.2 0
vertex 45.2 -40.4 0
vertex 45.2 -45.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -45.2 10.52
vertex 45.2 -45.2 10.52
vertex 45.2 -40.4 10.52
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34.8 -45.2 10.52
vertex 45.2 -40.4 10.52
vertex 34.8 -40.4 10.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -45.2 0
vertex 45.2 -45.2 0
vertex 45.2 -45.2 10.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 34.8 -45.2 0
vertex 45.2 -45.2 10.52
vertex 34.8 -45.2 10.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -40.4 0
vertex 34.8 -40.4 0
vertex 34.8 -40.4 10.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45.2 -40.4 0
vertex 34.8 -40.4 10.52
vertex 45.2 -40.4 10.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -40.4 0
vertex 34.8 -45.2 0
vertex 34.8 -45.2 10.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 34.8 -40.4 0
vertex 34.8 -45.2 10.52
vertex 34.8 -40.4 10.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -45.2 0
vertex 45.2 -40.4 0
vertex 45.2 -40.4 10.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45.2 -45.2 0
vertex 45.2 -40.4 10.52
vertex 45.2 -45.2 10.52
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -48 -2.44 -1.6
vertex -48 48 -1.6
vertex -44 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -48 -2.44 -1.6
vertex -44 48 -1.6
vertex -44 -2.44 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -48 -2.44 0
vertex -44 -2.44 0
vertex -44 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -48 -2.44 0
vertex -44 48 0
vertex -48 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -48 -2.44 -1.6
vertex -44 -2.44 -1.6
vertex -44 -2.44 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -48 -2.44 -1.6
vertex -44 -2.44 0
vertex -48 -2.44 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -44 48 -1.6
vertex -48 48 -1.6
vertex -48 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -44 48 -1.6
vertex -48 48 0
vertex -44 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -48 48 -1.6
vertex -48 -2.44 -1.6
vertex -48 -2.44 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -48 48 -1.6
vertex -48 -2.44 0
vertex -48 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -44 -2.44 -1.6
vertex -44 48 -1.6
vertex -44 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -44 -2.44 -1.6
vertex -44 48 0
vertex -44 -2.44 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -48 -48 -1.6
vertex -48 -21.64 -1.6
vertex -44 -21.64 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -48 -48 -1.6
vertex -44 -21.64 -1.6
vertex -44 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -48 -48 0
vertex -44 -48 0
vertex -44 -21.64 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -48 -48 0
vertex -44 -21.64 0
vertex -48 -21.64 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -48 -48 -1.6
vertex -44 -48 -1.6
vertex -44 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -48 -48 -1.6
vertex -44 -48 0
vertex -48 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -44 -21.64 -1.6
vertex -48 -21.64 -1.6
vertex -48 -21.64 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -44 -21.64 -1.6
vertex -48 -21.64 0
vertex -44 -21.64 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -48 -21.64 -1.6
vertex -48 -48 -1.6
vertex -48 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -48 -21.64 -1.6
vertex -48 -48 0
vertex -48 -21.64 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -44 -48 -1.6
vertex -44 -21.64 -1.6
vertex -44 -21.64 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -44 -48 -1.6
vertex -44 -21.64 0
vertex -44 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -44 -3.72 -1.6
vertex -44 48 -1.6
vertex -40 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -44 -3.72 -1.6
vertex -40 48 -1.6
vertex -40 -3.72 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -44 -3.72 0
vertex -40 -3.72 0
vertex -40 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -44 -3.72 0
vertex -40 48 0
vertex -44 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -44 -3.72 -1.6
vertex -40 -3.72 -1.6
vertex -40 -3.72 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -44 -3.72 -1.6
vertex -40 -3.72 0
vertex -44 -3.72 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40 48 -1.6
vertex -44 48 -1.6
vertex -44 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40 48 -1.6
vertex -44 48 0
vertex -40 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -44 48 -1.6
vertex -44 -3.72 -1.6
vertex -44 -3.72 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -44 48 -1.6
vertex -44 -3.72 0
vertex -44 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40 -3.72 -1.6
vertex -40 48 -1.6
vertex -40 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40 -3.72 -1.6
vertex -40 48 0
vertex -40 -3.72 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -44 -48 -1.6
vertex -44 -22.92 -1.6
vertex -40 -22.92 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -44 -48 -1.6
vertex -40 -22.92 -1.6
vertex -40 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -44 -48 0
vertex -40 -48 0
vertex -40 -22.92 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -44 -48 0
vertex -40 -22.92 0
vertex -44 -22.92 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -44 -48 -1.6
vertex -40 -48 -1.6
vertex -40 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -44 -48 -1.6
vertex -40 -48 0
vertex -44 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40 -22.92 -1.6
vertex -44 -22.92 -1.6
vertex -44 -22.92 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -40 -22.92 -1.6
vertex -44 -22.92 0
vertex -40 -22.92 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -44 -22.92 -1.6
vertex -44 -48 -1.6
vertex -44 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -44 -22.92 -1.6
vertex -44 -48 0
vertex -44 -22.92 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40 -48 -1.6
vertex -40 -22.92 -1.6
vertex -40 -22.92 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -40 -48 -1.6
vertex -40 -22.92 0
vertex -40 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -40 -5.24 -1.6
vertex -40 48 -1.6
vertex -36 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -40 -5.24 -1.6
vertex -36 48 -1.6
vertex -36 -5.24 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -40 -5.24 0
vertex -36 -5.24 0
vertex -36 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -40 -5.24 0
vertex -36 48 0
vertex -40 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -40 -5.24 -1.6
vertex -36 -5.24 -1.6
vertex -36 -5.24 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -40 -5.24 -1.6
vertex -36 -5.24 0
vertex -40 -5.24 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -36 48 -1.6
vertex -40 48 -1.6
vertex -40 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -36 48 -1.6
vertex -40 48 0
vertex -36 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -40 48 -1.6
vertex -40 -5.24 -1.6
vertex -40 -5.24 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -40 48 -1.6
vertex -40 -5.24 0
vertex -40 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -36 -5.24 -1.6
vertex -36 48 -1.6
vertex -36 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -36 -5.24 -1.6
vertex -36 48 0
vertex -36 -5.24 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -40 -48 -1.6
vertex -40 -24.44 -1.6
vertex -36 -24.44 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -40 -48 -1.6
vertex -36 -24.44 -1.6
vertex -36 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -40 -48 0
vertex -36 -48 0
vertex -36 -24.44 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -40 -48 0
vertex -36 -24.44 0
vertex -40 -24.44 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -40 -48 -1.6
vertex -36 -48 -1.6
vertex -36 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -40 -48 -1.6
vertex -36 -48 0
vertex -40 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -36 -24.44 -1.6
vertex -40 -24.44 -1.6
vertex -40 -24.44 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -36 -24.44 -1.6
vertex -40 -24.44 0
vertex -36 -24.44 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -40 -24.44 -1.6
vertex -40 -48 -1.6
vertex -40 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -40 -24.44 -1.6
vertex -40 -48 0
vertex -40 -24.44 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -36 -48 -1.6
vertex -36 -24.44 -1.6
vertex -36 -24.44 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -36 -48 -1.6
vertex -36 -24.44 0
vertex -36 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -36 -7.04 -1.6
vertex -36 48 -1.6
vertex -32 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -36 -7.04 -1.6
vertex -32 48 -1.6
vertex -32 -7.04 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -36 -7.04 0
vertex -32 -7.04 0
vertex -32 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -36 -7.04 0
vertex -32 48 0
vertex -36 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -36 -7.04 -1.6
vertex -32 -7.04 -1.6
vertex -32 -7.04 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -36 -7.04 -1.6
vertex -32 -7.04 0
vertex -36 -7.04 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -32 48 -1.6
vertex -36 48 -1.6
vertex -36 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -32 48 -1.6
vertex -36 48 0
vertex -32 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -36 48 -1.6
vertex -36 -7.04 -1.6
vertex -36 -7.04 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -36 48 -1.6
vertex -36 -7.04 0
vertex -36 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -32 -7.04 -1.6
vertex -32 48 -1.6
vertex -32 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -32 -7.04 -1.6
vertex -32 48 0
vertex -32 -7.04 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -36 -48 -1.6
vertex -36 -26.24 -1.6
vertex -32 -26.24 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -36 -48 -1.6
vertex -32 -26.24 -1.6
vertex -32 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -36 -48 0
vertex -32 -48 0
vertex -32 -26.24 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -36 -48 0
vertex -32 -26.24 0
vertex -36 -26.24 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -36 -48 -1.6
vertex -32 -48 -1.6
vertex -32 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -36 -48 -1.6
vertex -32 -48 0
vertex -36 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -32 -26.24 -1.6
vertex -36 -26.24 -1.6
vertex -36 -26.24 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -32 -26.24 -1.6
vertex -36 -26.24 0
vertex -32 -26.24 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -36 -26.24 -1.6
vertex -36 -48 -1.6
vertex -36 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -36 -26.24 -1.6
vertex -36 -48 0
vertex -36 -26.24 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -32 -48 -1.6
vertex -32 -26.24 -1.6
vertex -32 -26.24 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -32 -48 -1.6
vertex -32 -26.24 0
vertex -32 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -32 -9.08 -1.6
vertex -32 48 -1.6
vertex -28 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -32 -9.08 -1.6
vertex -28 48 -1.6
vertex -28 -9.08 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -32 -9.08 0
vertex -28 -9.08 0
vertex -28 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -32 -9.08 0
vertex -28 48 0
vertex -32 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -32 -9.08 -1.6
vertex -28 -9.08 -1.6
vertex -28 -9.08 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -32 -9.08 -1.6
vertex -28 -9.08 0
vertex -32 -9.08 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -28 48 -1.6
vertex -32 48 -1.6
vertex -32 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -28 48 -1.6
vertex -32 48 0
vertex -28 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -32 48 -1.6
vertex -32 -9.08 -1.6
vertex -32 -9.08 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -32 48 -1.6
vertex -32 -9.08 0
vertex -32 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -28 -9.08 -1.6
vertex -28 48 -1.6
vertex -28 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -28 -9.08 -1.6
vertex -28 48 0
vertex -28 -9.08 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -32 -48 -1.6
vertex -32 -28.28 -1.6
vertex -28 -28.28 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -32 -48 -1.6
vertex -28 -28.28 -1.6
vertex -28 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -32 -48 0
vertex -28 -48 0
vertex -28 -28.28 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -32 -48 0
vertex -28 -28.28 0
vertex -32 -28.28 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -32 -48 -1.6
vertex -28 -48 -1.6
vertex -28 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -32 -48 -1.6
vertex -28 -48 0
vertex -32 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -28 -28.28 -1.6
vertex -32 -28.28 -1.6
vertex -32 -28.28 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -28 -28.28 -1.6
vertex -32 -28.28 0
vertex -28 -28.28 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -32 -28.28 -1.6
vertex -32 -48 -1.6
vertex -32 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -32 -28.28 -1.6
vertex -32 -48 0
vertex -32 -28.28 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -28 -48 -1.6
vertex -28 -28.28 -1.6
vertex -28 -28.28 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -28 -48 -1.6
vertex -28 -28.28 0
vertex -28 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -28 -11.36 -1.6
vertex -28 48 -1.6
vertex -24 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -28 -11.36 -1.6
vertex -24 48 -1.6
vertex -24 -11.36 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -28 -11.36 0
vertex -24 -11.36 0
vertex -24 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -28 -11.36 0
vertex -24 48 0
vertex -28 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -28 -11.36 -1.6
vertex -24 -11.36 -1.6
vertex -24 -11.36 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -28 -11.36 -1.6
vertex -24 -11.36 0
vertex -28 -11.36 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24 48 -1.6
vertex -28 48 -1.6
vertex -28 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24 48 -1.6
vertex -28 48 0
vertex -24 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -28 48 -1.6
vertex -28 -11.36 -1.6
vertex -28 -11.36 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -28 48 -1.6
vertex -28 -11.36 0
vertex -28 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24 -11.36 -1.6
vertex -24 48 -1.6
vertex -24 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24 -11.36 -1.6
vertex -24 48 0
vertex -24 -11.36 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -28 -48 -1.6
vertex -28 -30.56 -1.6
vertex -24 -30.56 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -28 -48 -1.6
vertex -24 -30.56 -1.6
vertex -24 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -28 -48 0
vertex -24 -48 0
vertex -24 -30.56 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -28 -48 0
vertex -24 -30.56 0
vertex -28 -30.56 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -28 -48 -1.6
vertex -24 -48 -1.6
vertex -24 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -28 -48 -1.6
vertex -24 -48 0
vertex -28 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24 -30.56 -1.6
vertex -28 -30.56 -1.6
vertex -28 -30.56 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -24 -30.56 -1.6
vertex -28 -30.56 0
vertex -24 -30.56 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -28 -30.56 -1.6
vertex -28 -48 -1.6
vertex -28 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -28 -30.56 -1.6
vertex -28 -48 0
vertex -28 -30.56 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24 -48 -1.6
vertex -24 -30.56 -1.6
vertex -24 -30.56 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -24 -48 -1.6
vertex -24 -30.56 0
vertex -24 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -24 -13.88 -1.6
vertex -24 48 -1.6
vertex -20 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -24 -13.88 -1.6
vertex -20 48 -1.6
vertex -20 -13.88 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -24 -13.88 0
vertex -20 -13.88 0
vertex -20 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -24 -13.88 0
vertex -20 48 0
vertex -24 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -24 -13.88 -1.6
vertex -20 -13.88 -1.6
vertex -20 -13.88 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -24 -13.88 -1.6
vertex -20 -13.88 0
vertex -24 -13.88 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -20 48 -1.6
vertex -24 48 -1.6
vertex -24 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -20 48 -1.6
vertex -24 48 0
vertex -20 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -24 48 -1.6
vertex -24 -13.88 -1.6
vertex -24 -13.88 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -24 48 -1.6
vertex -24 -13.88 0
vertex -24 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -20 -13.88 -1.6
vertex -20 48 -1.6
vertex -20 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -20 -13.88 -1.6
vertex -20 48 0
vertex -20 -13.88 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -24 -48 -1.6
vertex -24 -33.08 -1.6
vertex -20 -33.08 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -24 -48 -1.6
vertex -20 -33.08 -1.6
vertex -20 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -24 -48 0
vertex -20 -48 0
vertex -20 -33.08 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -24 -48 0
vertex -20 -33.08 0
vertex -24 -33.08 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -24 -48 -1.6
vertex -20 -48 -1.6
vertex -20 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -24 -48 -1.6
vertex -20 -48 0
vertex -24 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -20 -33.08 -1.6
vertex -24 -33.08 -1.6
vertex -24 -33.08 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -20 -33.08 -1.6
vertex -24 -33.08 0
vertex -20 -33.08 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -24 -33.08 -1.6
vertex -24 -48 -1.6
vertex -24 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -24 -33.08 -1.6
vertex -24 -48 0
vertex -24 -33.08 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -20 -48 -1.6
vertex -20 -33.08 -1.6
vertex -20 -33.08 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -20 -48 -1.6
vertex -20 -33.08 0
vertex -20 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -20 -16.6 -1.6
vertex -20 48 -1.6
vertex -16 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -20 -16.6 -1.6
vertex -16 48 -1.6
vertex -16 -16.6 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -20 -16.6 0
vertex -16 -16.6 0
vertex -16 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -20 -16.6 0
vertex -16 48 0
vertex -20 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -20 -16.6 -1.6
vertex -16 -16.6 -1.6
vertex -16 -16.6 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -20 -16.6 -1.6
vertex -16 -16.6 0
vertex -20 -16.6 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -16 48 -1.6
vertex -20 48 -1.6
vertex -20 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -16 48 -1.6
vertex -20 48 0
vertex -16 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -20 48 -1.6
vertex -20 -16.6 -1.6
vertex -20 -16.6 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -20 48 -1.6
vertex -20 -16.6 0
vertex -20 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -16 -16.6 -1.6
vertex -16 48 -1.6
vertex -16 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -16 -16.6 -1.6
vertex -16 48 0
vertex -16 -16.6 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -20 -48 -1.6
vertex -20 -35.8 -1.6
vertex -16 -35.8 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -20 -48 -1.6
vertex -16 -35.8 -1.6
vertex -16 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -20 -48 0
vertex -16 -48 0
vertex -16 -35.8 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -20 -48 0
vertex -16 -35.8 0
vertex -20 -35.8 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -20 -48 -1.6
vertex -16 -48 -1.6
vertex -16 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -20 -48 -1.6
vertex -16 -48 0
vertex -20 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -16 -35.8 -1.6
vertex -20 -35.8 -1.6
vertex -20 -35.8 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -16 -35.8 -1.6
vertex -20 -35.8 0
vertex -16 -35.8 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -20 -35.8 -1.6
vertex -20 -48 -1.6
vertex -20 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -20 -35.8 -1.6
vertex -20 -48 0
vertex -20 -35.8 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -16 -48 -1.6
vertex -16 -35.8 -1.6
vertex -16 -35.8 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -16 -48 -1.6
vertex -16 -35.8 0
vertex -16 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -16 -19.48 -1.6
vertex -16 48 -1.6
vertex -12 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -16 -19.48 -1.6
vertex -12 48 -1.6
vertex -12 -19.48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -16 -19.48 0
vertex -12 -19.48 0
vertex -12 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -16 -19.48 0
vertex -12 48 0
vertex -16 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -16 -19.48 -1.6
vertex -12 -19.48 -1.6
vertex -12 -19.48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -16 -19.48 -1.6
vertex -12 -19.48 0
vertex -16 -19.48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 48 -1.6
vertex -16 48 -1.6
vertex -16 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 48 -1.6
vertex -16 48 0
vertex -12 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -16 48 -1.6
vertex -16 -19.48 -1.6
vertex -16 -19.48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -16 48 -1.6
vertex -16 -19.48 0
vertex -16 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -12 -19.48 -1.6
vertex -12 48 -1.6
vertex -12 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -12 -19.48 -1.6
vertex -12 48 0
vertex -12 -19.48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -16 -48 -1.6
vertex -16 -38.68 -1.6
vertex -12 -38.68 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -16 -48 -1.6
vertex -12 -38.68 -1.6
vertex -12 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -16 -48 0
vertex -12 -48 0
vertex -12 -38.68 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -16 -48 0
vertex -12 -38.68 0
vertex -16 -38.68 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -16 -48 -1.6
vertex -12 -48 -1.6
vertex -12 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -16 -48 -1.6
vertex -12 -48 0
vertex -16 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 -38.68 -1.6
vertex -16 -38.68 -1.6
vertex -16 -38.68 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 -38.68 -1.6
vertex -16 -38.68 0
vertex -12 -38.68 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -16 -38.68 -1.6
vertex -16 -48 -1.6
vertex -16 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -16 -38.68 -1.6
vertex -16 -48 0
vertex -16 -38.68 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -12 -48 -1.6
vertex -12 -38.68 -1.6
vertex -12 -38.68 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -12 -48 -1.6
vertex -12 -38.68 0
vertex -12 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -22.52 -1.6
vertex -12 48 -1.6
vertex -8 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -22.52 -1.6
vertex -8 48 -1.6
vertex -8 -22.52 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -22.52 0
vertex -8 -22.52 0
vertex -8 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -22.52 0
vertex -8 48 0
vertex -12 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -22.52 -1.6
vertex -8 -22.52 -1.6
vertex -8 -22.52 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -22.52 -1.6
vertex -8 -22.52 0
vertex -12 -22.52 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 48 -1.6
vertex -12 48 -1.6
vertex -12 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 48 -1.6
vertex -12 48 0
vertex -8 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 48 -1.6
vertex -12 -22.52 -1.6
vertex -12 -22.52 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 48 -1.6
vertex -12 -22.52 0
vertex -12 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -22.52 -1.6
vertex -8 48 -1.6
vertex -8 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -22.52 -1.6
vertex -8 48 0
vertex -8 -22.52 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -48 -1.6
vertex -12 -41.72 -1.6
vertex -8 -41.72 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -48 -1.6
vertex -8 -41.72 -1.6
vertex -8 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -48 0
vertex -8 -48 0
vertex -8 -41.72 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -48 0
vertex -8 -41.72 0
vertex -12 -41.72 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -48 -1.6
vertex -8 -48 -1.6
vertex -8 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -48 -1.6
vertex -8 -48 0
vertex -12 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 -41.72 -1.6
vertex -12 -41.72 -1.6
vertex -12 -41.72 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 -41.72 -1.6
vertex -12 -41.72 0
vertex -8 -41.72 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -41.72 -1.6
vertex -12 -48 -1.6
vertex -12 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -41.72 -1.6
vertex -12 -48 0
vertex -12 -41.72 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -48 -1.6
vertex -8 -41.72 -1.6
vertex -8 -41.72 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -48 -1.6
vertex -8 -41.72 0
vertex -8 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -25.64 -1.6
vertex -8 48 -1.6
vertex -4 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -25.64 -1.6
vertex -4 48 -1.6
vertex -4 -25.64 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -25.64 0
vertex -4 -25.64 0
vertex -4 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -25.64 0
vertex -4 48 0
vertex -8 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -25.64 -1.6
vertex -4 -25.64 -1.6
vertex -4 -25.64 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -25.64 -1.6
vertex -4 -25.64 0
vertex -8 -25.64 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 48 -1.6
vertex -8 48 -1.6
vertex -8 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 48 -1.6
vertex -8 48 0
vertex -4 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 48 -1.6
vertex -8 -25.64 -1.6
vertex -8 -25.64 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 48 -1.6
vertex -8 -25.64 0
vertex -8 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -25.64 -1.6
vertex -4 48 -1.6
vertex -4 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -25.64 -1.6
vertex -4 48 0
vertex -4 -25.64 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -48 -1.6
vertex -8 -44.84 -1.6
vertex -4 -44.84 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -48 -1.6
vertex -4 -44.84 -1.6
vertex -4 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -48 0
vertex -4 -48 0
vertex -4 -44.84 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -48 0
vertex -4 -44.84 0
vertex -8 -44.84 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -48 -1.6
vertex -4 -48 -1.6
vertex -4 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -48 -1.6
vertex -4 -48 0
vertex -8 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 -44.84 -1.6
vertex -8 -44.84 -1.6
vertex -8 -44.84 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 -44.84 -1.6
vertex -8 -44.84 0
vertex -4 -44.84 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -44.84 -1.6
vertex -8 -48 -1.6
vertex -8 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -44.84 -1.6
vertex -8 -48 0
vertex -8 -44.84 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -48 -1.6
vertex -4 -44.84 -1.6
vertex -4 -44.84 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -48 -1.6
vertex -4 -44.84 0
vertex -4 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -28.8 -1.6
vertex -4 48 -1.6
vertex 0 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -28.8 -1.6
vertex 0 48 -1.6
vertex 0 -28.8 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -28.8 0
vertex 0 -28.8 0
vertex 0 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -28.8 0
vertex 0 48 0
vertex -4 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -28.8 -1.6
vertex 0 -28.8 -1.6
vertex 0 -28.8 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -28.8 -1.6
vertex 0 -28.8 0
vertex -4 -28.8 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 48 -1.6
vertex -4 48 -1.6
vertex -4 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 48 -1.6
vertex -4 48 0
vertex 0 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 48 -1.6
vertex -4 -28.8 -1.6
vertex -4 -28.8 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 48 -1.6
vertex -4 -28.8 0
vertex -4 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 0 -28.8 -1.6
vertex 0 48 -1.6
vertex 0 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 0 -28.8 -1.6
vertex 0 48 0
vertex 0 -28.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -32 -1.6
vertex 0 48 -1.6
vertex 4 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -32 -1.6
vertex 4 48 -1.6
vertex 4 -32 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -32 0
vertex 4 -32 0
vertex 4 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -32 0
vertex 4 48 0
vertex 0 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -32 -1.6
vertex 4 -32 -1.6
vertex 4 -32 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -32 -1.6
vertex 4 -32 0
vertex 0 -32 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 48 -1.6
vertex 0 48 -1.6
vertex 0 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 48 -1.6
vertex 0 48 0
vertex 4 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 48 -1.6
vertex 0 -32 -1.6
vertex 0 -32 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 48 -1.6
vertex 0 -32 0
vertex 0 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 -32 -1.6
vertex 4 48 -1.6
vertex 4 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 -32 -1.6
vertex 4 48 0
vertex 4 -32 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 -35.16 -1.6
vertex 4 48 -1.6
vertex 8 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 -35.16 -1.6
vertex 8 48 -1.6
vertex 8 -35.16 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 -35.16 0
vertex 8 -35.16 0
vertex 8 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 -35.16 0
vertex 8 48 0
vertex 4 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 -35.16 -1.6
vertex 8 -35.16 -1.6
vertex 8 -35.16 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 -35.16 -1.6
vertex 8 -35.16 0
vertex 4 -35.16 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 48 -1.6
vertex 4 48 -1.6
vertex 4 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 48 -1.6
vertex 4 48 0
vertex 8 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 48 -1.6
vertex 4 -35.16 -1.6
vertex 4 -35.16 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 48 -1.6
vertex 4 -35.16 0
vertex 4 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 -35.16 -1.6
vertex 8 48 -1.6
vertex 8 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 -35.16 -1.6
vertex 8 48 0
vertex 8 -35.16 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 -38.28 -1.6
vertex 8 48 -1.6
vertex 12 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 -38.28 -1.6
vertex 12 48 -1.6
vertex 12 -38.28 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -38.28 0
vertex 12 -38.28 0
vertex 12 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -38.28 0
vertex 12 48 0
vertex 8 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -38.28 -1.6
vertex 12 -38.28 -1.6
vertex 12 -38.28 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -38.28 -1.6
vertex 12 -38.28 0
vertex 8 -38.28 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12 48 -1.6
vertex 8 48 -1.6
vertex 8 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12 48 -1.6
vertex 8 48 0
vertex 12 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 48 -1.6
vertex 8 -38.28 -1.6
vertex 8 -38.28 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 48 -1.6
vertex 8 -38.28 0
vertex 8 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12 -38.28 -1.6
vertex 12 48 -1.6
vertex 12 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12 -38.28 -1.6
vertex 12 48 0
vertex 12 -38.28 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 12 -41.32 -1.6
vertex 12 48 -1.6
vertex 16 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 12 -41.32 -1.6
vertex 16 48 -1.6
vertex 16 -41.32 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 12 -41.32 0
vertex 16 -41.32 0
vertex 16 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 12 -41.32 0
vertex 16 48 0
vertex 12 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 12 -41.32 -1.6
vertex 16 -41.32 -1.6
vertex 16 -41.32 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 12 -41.32 -1.6
vertex 16 -41.32 0
vertex 12 -41.32 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 16 48 -1.6
vertex 12 48 -1.6
vertex 12 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 16 48 -1.6
vertex 12 48 0
vertex 16 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 12 48 -1.6
vertex 12 -41.32 -1.6
vertex 12 -41.32 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 12 48 -1.6
vertex 12 -41.32 0
vertex 12 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 16 -41.32 -1.6
vertex 16 48 -1.6
vertex 16 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 16 -41.32 -1.6
vertex 16 48 0
vertex 16 -41.32 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 16 -44.2 -1.6
vertex 16 48 -1.6
vertex 20 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 16 -44.2 -1.6
vertex 20 48 -1.6
vertex 20 -44.2 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 16 -44.2 0
vertex 20 -44.2 0
vertex 20 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 16 -44.2 0
vertex 20 48 0
vertex 16 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 16 -44.2 -1.6
vertex 20 -44.2 -1.6
vertex 20 -44.2 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 16 -44.2 -1.6
vertex 20 -44.2 0
vertex 16 -44.2 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 20 48 -1.6
vertex 16 48 -1.6
vertex 16 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 20 48 -1.6
vertex 16 48 0
vertex 20 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 16 48 -1.6
vertex 16 -44.2 -1.6
vertex 16 -44.2 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 16 48 -1.6
vertex 16 -44.2 0
vertex 16 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 20 -44.2 -1.6
vertex 20 48 -1.6
vertex 20 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 20 -44.2 -1.6
vertex 20 48 0
vertex 20 -44.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 20 -46.92 -1.6
vertex 20 48 -1.6
vertex 24 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 20 -46.92 -1.6
vertex 24 48 -1.6
vertex 24 -46.92 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 20 -46.92 0
vertex 24 -46.92 0
vertex 24 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 20 -46.92 0
vertex 24 48 0
vertex 20 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 20 -46.92 -1.6
vertex 24 -46.92 -1.6
vertex 24 -46.92 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 20 -46.92 -1.6
vertex 24 -46.92 0
vertex 20 -46.92 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 24 48 -1.6
vertex 20 48 -1.6
vertex 20 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 24 48 -1.6
vertex 20 48 0
vertex 24 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 20 48 -1.6
vertex 20 -46.92 -1.6
vertex 20 -46.92 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 20 48 -1.6
vertex 20 -46.92 0
vertex 20 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 24 -46.92 -1.6
vertex 24 48 -1.6
vertex 24 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 24 -46.92 -1.6
vertex 24 48 0
vertex 24 -46.92 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 24 -48 -1.6
vertex 24 48 -1.6
vertex 28 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 24 -48 -1.6
vertex 28 48 -1.6
vertex 28 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24 -48 0
vertex 28 -48 0
vertex 28 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 24 -48 0
vertex 28 48 0
vertex 24 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24 -48 -1.6
vertex 28 -48 -1.6
vertex 28 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 24 -48 -1.6
vertex 28 -48 0
vertex 24 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 48 -1.6
vertex 24 48 -1.6
vertex 24 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 28 48 -1.6
vertex 24 48 0
vertex 28 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24 48 -1.6
vertex 24 -48 -1.6
vertex 24 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 24 48 -1.6
vertex 24 -48 0
vertex 24 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -48 -1.6
vertex 28 48 -1.6
vertex 28 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 28 -48 -1.6
vertex 28 48 0
vertex 28 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 28 -48 -1.6
vertex 28 48 -1.6
vertex 32 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 28 -48 -1.6
vertex 32 48 -1.6
vertex 32 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 -48 0
vertex 32 -48 0
vertex 32 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 28 -48 0
vertex 32 48 0
vertex 28 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -48 -1.6
vertex 32 -48 -1.6
vertex 32 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 28 -48 -1.6
vertex 32 -48 0
vertex 28 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 48 -1.6
vertex 28 48 -1.6
vertex 28 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 48 -1.6
vertex 28 48 0
vertex 32 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 48 -1.6
vertex 28 -48 -1.6
vertex 28 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 28 48 -1.6
vertex 28 -48 0
vertex 28 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 -48 -1.6
vertex 32 48 -1.6
vertex 32 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 -48 -1.6
vertex 32 48 0
vertex 32 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 32 -48 -1.6
vertex 32 48 -1.6
vertex 36 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 32 -48 -1.6
vertex 36 48 -1.6
vertex 36 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 32 -48 0
vertex 36 -48 0
vertex 36 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 32 -48 0
vertex 36 48 0
vertex 32 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 32 -48 -1.6
vertex 36 -48 -1.6
vertex 36 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 32 -48 -1.6
vertex 36 -48 0
vertex 32 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 36 48 -1.6
vertex 32 48 -1.6
vertex 32 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 36 48 -1.6
vertex 32 48 0
vertex 36 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 32 48 -1.6
vertex 32 -48 -1.6
vertex 32 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 32 48 -1.6
vertex 32 -48 0
vertex 32 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 36 -48 -1.6
vertex 36 48 -1.6
vertex 36 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 36 -48 -1.6
vertex 36 48 0
vertex 36 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 36 -48 -1.6
vertex 36 48 -1.6
vertex 40 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 36 -48 -1.6
vertex 40 48 -1.6
vertex 40 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 -48 0
vertex 40 -48 0
vertex 40 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 36 -48 0
vertex 40 48 0
vertex 36 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 36 -48 -1.6
vertex 40 -48 -1.6
vertex 40 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 36 -48 -1.6
vertex 40 -48 0
vertex 36 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 40 48 -1.6
vertex 36 48 -1.6
vertex 36 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 40 48 -1.6
vertex 36 48 0
vertex 40 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 36 48 -1.6
vertex 36 -48 -1.6
vertex 36 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 36 48 -1.6
vertex 36 -48 0
vertex 36 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 40 -48 -1.6
vertex 40 48 -1.6
vertex 40 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 40 -48 -1.6
vertex 40 48 0
vertex 40 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40 -48 -1.6
vertex 40 48 -1.6
vertex 44 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 40 -48 -1.6
vertex 44 48 -1.6
vertex 44 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40 -48 0
vertex 44 -48 0
vertex 44 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 40 -48 0
vertex 44 48 0
vertex 40 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40 -48 -1.6
vertex 44 -48 -1.6
vertex 44 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 40 -48 -1.6
vertex 44 -48 0
vertex 40 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 44 48 -1.6
vertex 40 48 -1.6
vertex 40 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 44 48 -1.6
vertex 40 48 0
vertex 44 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40 48 -1.6
vertex 40 -48 -1.6
vertex 40 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 40 48 -1.6
vertex 40 -48 0
vertex 40 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 44 -48 -1.6
vertex 44 48 -1.6
vertex 44 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 44 -48 -1.6
vertex 44 48 0
vertex 44 -48 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 -48 -1.6
vertex 44 48 -1.6
vertex 48 48 -1.6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 -48 -1.6
vertex 48 48 -1.6
vertex 48 -48 -1.6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 -48 0
vertex 48 -48 0
vertex 48 48 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 -48 0
vertex 48 48 0
vertex 44 48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 -48 -1.6
vertex 48 -48 -1.6
vertex 48 -48 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 -48 -1.6
vertex 48 -48 0
vertex 44 -48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 48 48 -1.6
vertex 44 48 -1.6
vertex 44 48 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 48 48 -1.6
vertex 44 48 0
vertex 48 48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 48 -1.6
vertex 44 -48 -1.6
vertex 44 -48 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 48 -1.6
vertex 44 -48 0
vertex 44 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 48 -48 -1.6
vertex 48 48 -1.6
vertex 48 48 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 48 -48 -1.6
vertex 48 48 0
vertex 48 -48 0
endloop
endfacet
endsolid civicpulse
```

### The demo reports

Select a marker to read the report. All of these records are made up.

```geojson
{"type":"FeatureCollection","features":[{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5886,12.9756]},"properties":{"id":"CP-1001","title":"Open manhole on a walking route","urgency":"critical","status":"pending","note":"Made-up demo record","marker-color":"#8a0f1f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5986,12.9636]},"properties":{"id":"CP-1002","title":"Streetlights out along a lane","urgency":"medium","status":"review","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6036,12.9826]},"properties":{"id":"CP-1003","title":"Water pipe burst","urgency":"high","status":"progress","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5826,12.9686]},"properties":{"id":"CP-1004","title":"Garbage pile not collected","urgency":"medium","status":"pending","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6106,12.9786]},"properties":{"id":"CP-1005","title":"Deep pothole at a junction","urgency":"medium","status":"progress","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5916,12.9596]},"properties":{"id":"CP-1006","title":"Exposed wire on a pole","urgency":"critical","status":"review","note":"Made-up demo record","marker-color":"#8a0f1f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5836,12.9866]},"properties":{"id":"CP-1007","title":"Waterlogging after rain","urgency":"high","status":"pending","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5856,12.9736]},"properties":{"id":"CP-1008","title":"Broken footpath slabs","urgency":"high","status":"resolved","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6066,12.9556]},"properties":{"id":"CP-1009","title":"Power outage every evening","urgency":"high","status":"progress","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6006,12.9806]},"properties":{"id":"CP-1010","title":"Overflowing public bin","urgency":"medium","status":"resolved","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6136,12.9656]},"properties":{"id":"CP-1011","title":"Low water pressure","urgency":"low","status":"pending","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5976,12.9896]},"properties":{"id":"CP-1012","title":"Stray cattle on the main road","urgency":"high","status":"review","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6016,12.9626]},"properties":{"id":"CP-1013","title":"Damaged bus shelter","urgency":"low","status":"pending","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5796,12.9706]},"properties":{"id":"CP-1014","title":"Blocked storm drain","urgency":"medium","status":"resolved","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6076,12.9776]},"properties":{"id":"CP-1015","title":"Faded crossing near school","urgency":"medium","status":"progress","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5766,12.9846]},"properties":{"id":"CP-1016","title":"Lamp flickering all night","urgency":"low","status":"resolved","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5876,12.9576]},"properties":{"id":"CP-1017","title":"Construction rubble on pavement","urgency":"low","status":"pending","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5866,12.9856]},"properties":{"id":"CP-1018","title":"Leaking valve chamber","urgency":"medium","status":"pending","note":"Made-up demo record","marker-color":"#bd6c2c"}}]}
```

## Under the hood

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/layers-dark.svg">
  <img alt="Layers: interface in React, TypeScript, Tailwind CSS and WebGL2; keyword rules and priority score in the browser; browser local storage; Vite, GitHub Actions and GitHub Pages. Planned: AI service, shared database and staff sign-in." src="docs/readme/layers-light.svg" width="100%">
</picture>

| Address | What it does |
|---|---|
| `#/` | Landing page |
| `#/report` | Report an issue with a map pin and an optional photo |
| `#/dashboard` | Counts, status, category and urgency charts, recent reports |
| `#/map` | Leaflet and OpenStreetMap, with search, filters and a list view |
| `#/admin` | Review queue ordered by priority score, urgency override, status updates, reset |
| `#/issue/CP-1001` | One report: details, classification, timeline, related reports |
| `#/about` | The problem, the approach and what is planned |

Addresses sit after the `#`, so refreshing a page on GitHub Pages works.

## Run it on your computer

You need [Node 24](https://nodejs.org/) and Git.

```bash
git clone https://github.com/ForStudyUse01/CivicPulse-AI.git
cd CivicPulse-AI
npm install
npm run dev
```

Then open http://localhost:5173/CivicPulse-AI/.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Test routing, form validation, the classifier, the priority score and the urgency override |
| `npm run build` | Type check and build into `dist/` |
| `npm run preview` | Serve the build at http://localhost:4173/CivicPulse-AI/ |

## Make it yours

### Change the content

- Landing and About text, links and feature status: `src/content.ts`. Entries marked `draft: true`, and the challenges on the About page, need your team's own words.
- Live, GitHub and video links: `links` in `src/content.ts`. An empty link shows as "Link to be added".
- Walkthrough video: replace `public/demo.mp4` and `public/demo-poster.jpg`. Its text is under `demo` in `src/content.ts`.
- Gallery screenshots: put `.webp` files in `public/screens/` and set `screenshot` in `src/content.ts`.
- Your own city: change `MAP_CENTER` in `src/data/seed.ts`. The 18 starting reports are made up. They sit on a real map of central Bengaluru, and none of those events happened.

### Connect a real backend

| Part | File | What to change |
|---|---|---|
| Storage | `src/data/store.ts` | Replace the local storage reads and writes with API calls |
| AI classification | `src/data/classify.ts` | Keep the `classify()` signature and call your service |
| Sign-in and roles | new | Check permissions on the server, not only in the page |
| Photos | `src/lib/image.ts` | Upload the shrunk image instead of storing it in the browser |

Keep API keys on the server. Anything in this website's code is public.

The admin page has no sign-in. Anyone can open it and change the data in their own browser. Do not treat it as secure.

### Deploy your own copy

1. Fork the repository.
2. In your fork, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
3. If you renamed the repository, change `base` in `vite.config.ts` and the matching links in `src/content.ts`.
4. Push to `main`. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) tests, builds and publishes it.

## Troubleshooting

| What you see | Why | What to do |
|---|---|---|
| The city on the landing page is flat | The browser has no WebGL2, so a drawn skyline shows instead | Try another browser or turn on hardware acceleration |
| The map has no streets | Map tiles come from OpenStreetMap | Check your internet connection |
| Your reports are gone | They are saved in one browser only | Use the same browser, outside a private window |
| A fork shows a blank page | `base` does not match the repository name | Change it in `vite.config.ts` |

## License

The code is free to use, change and share under the [MIT license](LICENSE). The Archivo font, Leaflet and the other packages keep their own licenses, and the map tiles and data are from OpenStreetMap contributors.

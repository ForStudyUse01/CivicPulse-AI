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

A small version of the city on the landing page, built from the same layout code with taller buildings. It opens zoomed out, so select the zoom-in button a few times. Drag to rotate, scroll to zoom and right-drag to move.

```stl
solid civicpulse
facet normal 0 0 -1
outer loop
vertex -11.3 2.1 0
vertex -11.3 3.3 0
vertex -10.1 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11.3 2.1 0
vertex -10.1 3.3 0
vertex -10.1 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 2.1 1.68
vertex -10.1 2.1 1.68
vertex -10.1 3.3 1.68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 2.1 1.68
vertex -10.1 3.3 1.68
vertex -11.3 3.3 1.68
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 2.1 0
vertex -10.1 2.1 0
vertex -10.1 2.1 1.68
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 2.1 0
vertex -10.1 2.1 1.68
vertex -11.3 2.1 1.68
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10.1 3.3 0
vertex -11.3 3.3 0
vertex -11.3 3.3 1.68
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10.1 3.3 0
vertex -11.3 3.3 1.68
vertex -10.1 3.3 1.68
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 3.3 0
vertex -11.3 2.1 0
vertex -11.3 2.1 1.68
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 3.3 0
vertex -11.3 2.1 1.68
vertex -11.3 3.3 1.68
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 2.1 0
vertex -10.1 3.3 0
vertex -10.1 3.3 1.68
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 2.1 0
vertex -10.1 3.3 1.68
vertex -10.1 2.1 1.68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9.9 2.1 0
vertex -9.9 3.3 0
vertex -8.7 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9.9 2.1 0
vertex -8.7 3.3 0
vertex -8.7 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 2.1 2.41
vertex -8.7 2.1 2.41
vertex -8.7 3.3 2.41
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 2.1 2.41
vertex -8.7 3.3 2.41
vertex -9.9 3.3 2.41
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 2.1 0
vertex -8.7 2.1 0
vertex -8.7 2.1 2.41
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 2.1 0
vertex -8.7 2.1 2.41
vertex -9.9 2.1 2.41
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.7 3.3 0
vertex -9.9 3.3 0
vertex -9.9 3.3 2.41
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.7 3.3 0
vertex -9.9 3.3 2.41
vertex -8.7 3.3 2.41
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 3.3 0
vertex -9.9 2.1 0
vertex -9.9 2.1 2.41
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 3.3 0
vertex -9.9 2.1 2.41
vertex -9.9 3.3 2.41
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 2.1 0
vertex -8.7 3.3 0
vertex -8.7 3.3 2.41
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 2.1 0
vertex -8.7 3.3 2.41
vertex -8.7 2.1 2.41
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11.3 0.7 0
vertex -11.3 1.9 0
vertex -10.1 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11.3 0.7 0
vertex -10.1 1.9 0
vertex -10.1 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0.7 1.64
vertex -10.1 0.7 1.64
vertex -10.1 1.9 1.64
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0.7 1.64
vertex -10.1 1.9 1.64
vertex -11.3 1.9 1.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 0.7 0
vertex -10.1 0.7 0
vertex -10.1 0.7 1.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 0.7 0
vertex -10.1 0.7 1.64
vertex -11.3 0.7 1.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10.1 1.9 0
vertex -11.3 1.9 0
vertex -11.3 1.9 1.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10.1 1.9 0
vertex -11.3 1.9 1.64
vertex -10.1 1.9 1.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 1.9 0
vertex -11.3 0.7 0
vertex -11.3 0.7 1.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 1.9 0
vertex -11.3 0.7 1.64
vertex -11.3 1.9 1.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 0.7 0
vertex -10.1 1.9 0
vertex -10.1 1.9 1.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 0.7 0
vertex -10.1 1.9 1.64
vertex -10.1 0.7 1.64
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9.9 0.7 0
vertex -9.9 1.9 0
vertex -8.7 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9.9 0.7 0
vertex -8.7 1.9 0
vertex -8.7 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 0.7 1.19
vertex -8.7 0.7 1.19
vertex -8.7 1.9 1.19
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 0.7 1.19
vertex -8.7 1.9 1.19
vertex -9.9 1.9 1.19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 0.7 0
vertex -8.7 0.7 0
vertex -8.7 0.7 1.19
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 0.7 0
vertex -8.7 0.7 1.19
vertex -9.9 0.7 1.19
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.7 1.9 0
vertex -9.9 1.9 0
vertex -9.9 1.9 1.19
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.7 1.9 0
vertex -9.9 1.9 1.19
vertex -8.7 1.9 1.19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 1.9 0
vertex -9.9 0.7 0
vertex -9.9 0.7 1.19
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 1.9 0
vertex -9.9 0.7 1.19
vertex -9.9 1.9 1.19
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0.7 0
vertex -8.7 1.9 0
vertex -8.7 1.9 1.19
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0.7 0
vertex -8.7 1.9 1.19
vertex -8.7 0.7 1.19
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11.3 -11.3 0
vertex -11.3 -8.7 0
vertex -8.7 -8.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11.3 -11.3 0
vertex -8.7 -8.7 0
vertex -8.7 -11.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 -11.3 3.39
vertex -8.7 -11.3 3.39
vertex -8.7 -8.7 3.39
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 -11.3 3.39
vertex -8.7 -8.7 3.39
vertex -11.3 -8.7 3.39
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 -11.3 0
vertex -8.7 -11.3 0
vertex -8.7 -11.3 3.39
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 -11.3 0
vertex -8.7 -11.3 3.39
vertex -11.3 -11.3 3.39
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.7 -8.7 0
vertex -11.3 -8.7 0
vertex -11.3 -8.7 3.39
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8.7 -8.7 0
vertex -11.3 -8.7 3.39
vertex -8.7 -8.7 3.39
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 -8.7 0
vertex -11.3 -11.3 0
vertex -11.3 -11.3 3.39
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 -8.7 0
vertex -11.3 -11.3 3.39
vertex -11.3 -8.7 3.39
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 -11.3 0
vertex -8.7 -8.7 0
vertex -8.7 -8.7 3.39
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 -11.3 0
vertex -8.7 -8.7 3.39
vertex -8.7 -11.3 3.39
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 8.7 0
vertex -7.3 11.3 0
vertex -4.7 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 8.7 0
vertex -4.7 11.3 0
vertex -4.7 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 8.7 0.85
vertex -4.7 8.7 0.85
vertex -4.7 11.3 0.85
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 8.7 0.85
vertex -4.7 11.3 0.85
vertex -7.3 11.3 0.85
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 8.7 0
vertex -4.7 8.7 0
vertex -4.7 8.7 0.85
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 8.7 0
vertex -4.7 8.7 0.85
vertex -7.3 8.7 0.85
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 11.3 0
vertex -7.3 11.3 0
vertex -7.3 11.3 0.85
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 11.3 0
vertex -7.3 11.3 0.85
vertex -4.7 11.3 0.85
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 11.3 0
vertex -7.3 8.7 0
vertex -7.3 8.7 0.85
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 11.3 0
vertex -7.3 8.7 0.85
vertex -7.3 11.3 0.85
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 8.7 0
vertex -4.7 11.3 0
vertex -4.7 11.3 0.85
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 8.7 0
vertex -4.7 11.3 0.85
vertex -4.7 8.7 0.85
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 4.7 0
vertex -7.3 7.3 0
vertex -4.7 7.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 4.7 0
vertex -4.7 7.3 0
vertex -4.7 4.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 4.7 4.38
vertex -4.7 4.7 4.38
vertex -4.7 7.3 4.38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 4.7 4.38
vertex -4.7 7.3 4.38
vertex -7.3 7.3 4.38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 4.7 0
vertex -4.7 4.7 0
vertex -4.7 4.7 4.38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 4.7 0
vertex -4.7 4.7 4.38
vertex -7.3 4.7 4.38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 7.3 0
vertex -7.3 7.3 0
vertex -7.3 7.3 4.38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 7.3 0
vertex -7.3 7.3 4.38
vertex -4.7 7.3 4.38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 7.3 0
vertex -7.3 4.7 0
vertex -7.3 4.7 4.38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 7.3 0
vertex -7.3 4.7 4.38
vertex -7.3 7.3 4.38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 4.7 0
vertex -4.7 7.3 0
vertex -4.7 7.3 4.38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 4.7 0
vertex -4.7 7.3 4.38
vertex -4.7 4.7 4.38
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 2.1 0
vertex -7.3 3.3 0
vertex -6.1 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 2.1 0
vertex -6.1 3.3 0
vertex -6.1 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 2.1 6.82
vertex -6.1 2.1 6.82
vertex -6.1 3.3 6.82
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 2.1 6.82
vertex -6.1 3.3 6.82
vertex -7.3 3.3 6.82
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 2.1 0
vertex -6.1 2.1 0
vertex -6.1 2.1 6.82
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 2.1 0
vertex -6.1 2.1 6.82
vertex -7.3 2.1 6.82
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 3.3 0
vertex -7.3 3.3 0
vertex -7.3 3.3 6.82
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 3.3 0
vertex -7.3 3.3 6.82
vertex -6.1 3.3 6.82
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 3.3 0
vertex -7.3 2.1 0
vertex -7.3 2.1 6.82
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 3.3 0
vertex -7.3 2.1 6.82
vertex -7.3 3.3 6.82
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 2.1 0
vertex -6.1 3.3 0
vertex -6.1 3.3 6.82
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 2.1 0
vertex -6.1 3.3 6.82
vertex -6.1 2.1 6.82
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 2.1 0
vertex -5.9 3.3 0
vertex -4.7 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 2.1 0
vertex -4.7 3.3 0
vertex -4.7 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 2.1 2.33
vertex -4.7 2.1 2.33
vertex -4.7 3.3 2.33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 2.1 2.33
vertex -4.7 3.3 2.33
vertex -5.9 3.3 2.33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 2.1 0
vertex -4.7 2.1 0
vertex -4.7 2.1 2.33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 2.1 0
vertex -4.7 2.1 2.33
vertex -5.9 2.1 2.33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 3.3 0
vertex -5.9 3.3 0
vertex -5.9 3.3 2.33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 3.3 0
vertex -5.9 3.3 2.33
vertex -4.7 3.3 2.33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 3.3 0
vertex -5.9 2.1 0
vertex -5.9 2.1 2.33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 3.3 0
vertex -5.9 2.1 2.33
vertex -5.9 3.3 2.33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 2.1 0
vertex -4.7 3.3 0
vertex -4.7 3.3 2.33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 2.1 0
vertex -4.7 3.3 2.33
vertex -4.7 2.1 2.33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 0.7 0
vertex -7.3 1.9 0
vertex -6.1 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 0.7 0
vertex -6.1 1.9 0
vertex -6.1 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0.7 1.03
vertex -6.1 0.7 1.03
vertex -6.1 1.9 1.03
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0.7 1.03
vertex -6.1 1.9 1.03
vertex -7.3 1.9 1.03
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0.7 0
vertex -6.1 0.7 0
vertex -6.1 0.7 1.03
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0.7 0
vertex -6.1 0.7 1.03
vertex -7.3 0.7 1.03
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 1.9 0
vertex -7.3 1.9 0
vertex -7.3 1.9 1.03
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 1.9 0
vertex -7.3 1.9 1.03
vertex -6.1 1.9 1.03
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 1.9 0
vertex -7.3 0.7 0
vertex -7.3 0.7 1.03
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 1.9 0
vertex -7.3 0.7 1.03
vertex -7.3 1.9 1.03
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0.7 0
vertex -6.1 1.9 0
vertex -6.1 1.9 1.03
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0.7 0
vertex -6.1 1.9 1.03
vertex -6.1 0.7 1.03
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 0.7 0
vertex -5.9 1.9 0
vertex -4.7 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 0.7 0
vertex -4.7 1.9 0
vertex -4.7 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0.7 2.95
vertex -4.7 0.7 2.95
vertex -4.7 1.9 2.95
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0.7 2.95
vertex -4.7 1.9 2.95
vertex -5.9 1.9 2.95
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0.7 0
vertex -4.7 0.7 0
vertex -4.7 0.7 2.95
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0.7 0
vertex -4.7 0.7 2.95
vertex -5.9 0.7 2.95
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 1.9 0
vertex -5.9 1.9 0
vertex -5.9 1.9 2.95
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 1.9 0
vertex -5.9 1.9 2.95
vertex -4.7 1.9 2.95
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 1.9 0
vertex -5.9 0.7 0
vertex -5.9 0.7 2.95
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 1.9 0
vertex -5.9 0.7 2.95
vertex -5.9 1.9 2.95
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0.7 0
vertex -4.7 1.9 0
vertex -4.7 1.9 2.95
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0.7 0
vertex -4.7 1.9 2.95
vertex -4.7 0.7 2.95
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 -9.9 0
vertex -7.3 -8.7 0
vertex -6.1 -8.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 -9.9 0
vertex -6.1 -8.7 0
vertex -6.1 -9.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 -9.9 1.13
vertex -6.1 -9.9 1.13
vertex -6.1 -8.7 1.13
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 -9.9 1.13
vertex -6.1 -8.7 1.13
vertex -7.3 -8.7 1.13
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 -9.9 0
vertex -6.1 -9.9 0
vertex -6.1 -9.9 1.13
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 -9.9 0
vertex -6.1 -9.9 1.13
vertex -7.3 -9.9 1.13
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 -8.7 0
vertex -7.3 -8.7 0
vertex -7.3 -8.7 1.13
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 -8.7 0
vertex -7.3 -8.7 1.13
vertex -6.1 -8.7 1.13
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 -8.7 0
vertex -7.3 -9.9 0
vertex -7.3 -9.9 1.13
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 -8.7 0
vertex -7.3 -9.9 1.13
vertex -7.3 -8.7 1.13
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 -9.9 0
vertex -6.1 -8.7 0
vertex -6.1 -8.7 1.13
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 -9.9 0
vertex -6.1 -8.7 1.13
vertex -6.1 -9.9 1.13
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 -9.9 0
vertex -5.9 -8.7 0
vertex -4.7 -8.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 -9.9 0
vertex -4.7 -8.7 0
vertex -4.7 -9.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 -9.9 1.16
vertex -4.7 -9.9 1.16
vertex -4.7 -8.7 1.16
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 -9.9 1.16
vertex -4.7 -8.7 1.16
vertex -5.9 -8.7 1.16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 -9.9 0
vertex -4.7 -9.9 0
vertex -4.7 -9.9 1.16
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 -9.9 0
vertex -4.7 -9.9 1.16
vertex -5.9 -9.9 1.16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 -8.7 0
vertex -5.9 -8.7 0
vertex -5.9 -8.7 1.16
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 -8.7 0
vertex -5.9 -8.7 1.16
vertex -4.7 -8.7 1.16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 -8.7 0
vertex -5.9 -9.9 0
vertex -5.9 -9.9 1.16
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 -8.7 0
vertex -5.9 -9.9 1.16
vertex -5.9 -8.7 1.16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 -9.9 0
vertex -4.7 -8.7 0
vertex -4.7 -8.7 1.16
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 -9.9 0
vertex -4.7 -8.7 1.16
vertex -4.7 -9.9 1.16
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 -11.3 0
vertex -7.3 -10.1 0
vertex -6.1 -10.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7.3 -11.3 0
vertex -6.1 -10.1 0
vertex -6.1 -11.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 -11.3 1.06
vertex -6.1 -11.3 1.06
vertex -6.1 -10.1 1.06
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 -11.3 1.06
vertex -6.1 -10.1 1.06
vertex -7.3 -10.1 1.06
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 -11.3 0
vertex -6.1 -11.3 0
vertex -6.1 -11.3 1.06
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 -11.3 0
vertex -6.1 -11.3 1.06
vertex -7.3 -11.3 1.06
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 -10.1 0
vertex -7.3 -10.1 0
vertex -7.3 -10.1 1.06
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6.1 -10.1 0
vertex -7.3 -10.1 1.06
vertex -6.1 -10.1 1.06
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 -10.1 0
vertex -7.3 -11.3 0
vertex -7.3 -11.3 1.06
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 -10.1 0
vertex -7.3 -11.3 1.06
vertex -7.3 -10.1 1.06
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 -11.3 0
vertex -6.1 -10.1 0
vertex -6.1 -10.1 1.06
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 -11.3 0
vertex -6.1 -10.1 1.06
vertex -6.1 -11.3 1.06
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 -11.3 0
vertex -5.9 -10.1 0
vertex -4.7 -10.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5.9 -11.3 0
vertex -4.7 -10.1 0
vertex -4.7 -11.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 -11.3 0.99
vertex -4.7 -11.3 0.99
vertex -4.7 -10.1 0.99
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 -11.3 0.99
vertex -4.7 -10.1 0.99
vertex -5.9 -10.1 0.99
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 -11.3 0
vertex -4.7 -11.3 0
vertex -4.7 -11.3 0.99
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 -11.3 0
vertex -4.7 -11.3 0.99
vertex -5.9 -11.3 0.99
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 -10.1 0
vertex -5.9 -10.1 0
vertex -5.9 -10.1 0.99
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4.7 -10.1 0
vertex -5.9 -10.1 0.99
vertex -4.7 -10.1 0.99
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 -10.1 0
vertex -5.9 -11.3 0
vertex -5.9 -11.3 0.99
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 -10.1 0
vertex -5.9 -11.3 0.99
vertex -5.9 -10.1 0.99
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 -11.3 0
vertex -4.7 -10.1 0
vertex -4.7 -10.1 0.99
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 -11.3 0
vertex -4.7 -10.1 0.99
vertex -4.7 -11.3 0.99
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 10.1 0
vertex -3.3 11.3 0
vertex -2.1 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 10.1 0
vertex -2.1 11.3 0
vertex -2.1 10.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 10.1 3.21
vertex -2.1 10.1 3.21
vertex -2.1 11.3 3.21
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 10.1 3.21
vertex -2.1 11.3 3.21
vertex -3.3 11.3 3.21
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 10.1 0
vertex -2.1 10.1 0
vertex -2.1 10.1 3.21
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 10.1 0
vertex -2.1 10.1 3.21
vertex -3.3 10.1 3.21
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 11.3 0
vertex -3.3 11.3 0
vertex -3.3 11.3 3.21
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 11.3 0
vertex -3.3 11.3 3.21
vertex -2.1 11.3 3.21
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 11.3 0
vertex -3.3 10.1 0
vertex -3.3 10.1 3.21
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 11.3 0
vertex -3.3 10.1 3.21
vertex -3.3 11.3 3.21
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 10.1 0
vertex -2.1 11.3 0
vertex -2.1 11.3 3.21
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 10.1 0
vertex -2.1 11.3 3.21
vertex -2.1 10.1 3.21
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 10.1 0
vertex -1.9 11.3 0
vertex -0.7 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 10.1 0
vertex -0.7 11.3 0
vertex -0.7 10.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 10.1 2.94
vertex -0.7 10.1 2.94
vertex -0.7 11.3 2.94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 10.1 2.94
vertex -0.7 11.3 2.94
vertex -1.9 11.3 2.94
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 10.1 0
vertex -0.7 10.1 0
vertex -0.7 10.1 2.94
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 10.1 0
vertex -0.7 10.1 2.94
vertex -1.9 10.1 2.94
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 11.3 0
vertex -1.9 11.3 0
vertex -1.9 11.3 2.94
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 11.3 0
vertex -1.9 11.3 2.94
vertex -0.7 11.3 2.94
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 11.3 0
vertex -1.9 10.1 0
vertex -1.9 10.1 2.94
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 11.3 0
vertex -1.9 10.1 2.94
vertex -1.9 11.3 2.94
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 10.1 0
vertex -0.7 11.3 0
vertex -0.7 11.3 2.94
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 10.1 0
vertex -0.7 11.3 2.94
vertex -0.7 10.1 2.94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 8.7 0
vertex -3.3 9.9 0
vertex -2.1 9.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 8.7 0
vertex -2.1 9.9 0
vertex -2.1 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 8.7 3.38
vertex -2.1 8.7 3.38
vertex -2.1 9.9 3.38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 8.7 3.38
vertex -2.1 9.9 3.38
vertex -3.3 9.9 3.38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 8.7 0
vertex -2.1 8.7 0
vertex -2.1 8.7 3.38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 8.7 0
vertex -2.1 8.7 3.38
vertex -3.3 8.7 3.38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 9.9 0
vertex -3.3 9.9 0
vertex -3.3 9.9 3.38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 9.9 0
vertex -3.3 9.9 3.38
vertex -2.1 9.9 3.38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 9.9 0
vertex -3.3 8.7 0
vertex -3.3 8.7 3.38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 9.9 0
vertex -3.3 8.7 3.38
vertex -3.3 9.9 3.38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 8.7 0
vertex -2.1 9.9 0
vertex -2.1 9.9 3.38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 8.7 0
vertex -2.1 9.9 3.38
vertex -2.1 8.7 3.38
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 8.7 0
vertex -1.9 9.9 0
vertex -0.7 9.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 8.7 0
vertex -0.7 9.9 0
vertex -0.7 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 8.7 4
vertex -0.7 8.7 4
vertex -0.7 9.9 4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 8.7 4
vertex -0.7 9.9 4
vertex -1.9 9.9 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 8.7 0
vertex -0.7 8.7 0
vertex -0.7 8.7 4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 8.7 0
vertex -0.7 8.7 4
vertex -1.9 8.7 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 9.9 0
vertex -1.9 9.9 0
vertex -1.9 9.9 4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 9.9 0
vertex -1.9 9.9 4
vertex -0.7 9.9 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 9.9 0
vertex -1.9 8.7 0
vertex -1.9 8.7 4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 9.9 0
vertex -1.9 8.7 4
vertex -1.9 9.9 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 8.7 0
vertex -0.7 9.9 0
vertex -0.7 9.9 4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 8.7 0
vertex -0.7 9.9 4
vertex -0.7 8.7 4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 2.1 0
vertex -3.3 3.3 0
vertex -2.1 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 2.1 0
vertex -2.1 3.3 0
vertex -2.1 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 2.1 8.52
vertex -2.1 2.1 8.52
vertex -2.1 3.3 8.52
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 2.1 8.52
vertex -2.1 3.3 8.52
vertex -3.3 3.3 8.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 2.1 0
vertex -2.1 2.1 0
vertex -2.1 2.1 8.52
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 2.1 0
vertex -2.1 2.1 8.52
vertex -3.3 2.1 8.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 3.3 0
vertex -3.3 3.3 0
vertex -3.3 3.3 8.52
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 3.3 0
vertex -3.3 3.3 8.52
vertex -2.1 3.3 8.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 3.3 0
vertex -3.3 2.1 0
vertex -3.3 2.1 8.52
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 3.3 0
vertex -3.3 2.1 8.52
vertex -3.3 3.3 8.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 2.1 0
vertex -2.1 3.3 0
vertex -2.1 3.3 8.52
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 2.1 0
vertex -2.1 3.3 8.52
vertex -2.1 2.1 8.52
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 2.1 0
vertex -1.9 3.3 0
vertex -0.7 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 2.1 0
vertex -0.7 3.3 0
vertex -0.7 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 2.1 6.58
vertex -0.7 2.1 6.58
vertex -0.7 3.3 6.58
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 2.1 6.58
vertex -0.7 3.3 6.58
vertex -1.9 3.3 6.58
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 2.1 0
vertex -0.7 2.1 0
vertex -0.7 2.1 6.58
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 2.1 0
vertex -0.7 2.1 6.58
vertex -1.9 2.1 6.58
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 3.3 0
vertex -1.9 3.3 0
vertex -1.9 3.3 6.58
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 3.3 0
vertex -1.9 3.3 6.58
vertex -0.7 3.3 6.58
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 3.3 0
vertex -1.9 2.1 0
vertex -1.9 2.1 6.58
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 3.3 0
vertex -1.9 2.1 6.58
vertex -1.9 3.3 6.58
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 2.1 0
vertex -0.7 3.3 0
vertex -0.7 3.3 6.58
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 2.1 0
vertex -0.7 3.3 6.58
vertex -0.7 2.1 6.58
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 0.7 0
vertex -3.3 1.9 0
vertex -2.1 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.3 0.7 0
vertex -2.1 1.9 0
vertex -2.1 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0.7 7.33
vertex -2.1 0.7 7.33
vertex -2.1 1.9 7.33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0.7 7.33
vertex -2.1 1.9 7.33
vertex -3.3 1.9 7.33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0.7 0
vertex -2.1 0.7 0
vertex -2.1 0.7 7.33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0.7 0
vertex -2.1 0.7 7.33
vertex -3.3 0.7 7.33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 1.9 0
vertex -3.3 1.9 0
vertex -3.3 1.9 7.33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.1 1.9 0
vertex -3.3 1.9 7.33
vertex -2.1 1.9 7.33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 1.9 0
vertex -3.3 0.7 0
vertex -3.3 0.7 7.33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 1.9 0
vertex -3.3 0.7 7.33
vertex -3.3 1.9 7.33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0.7 0
vertex -2.1 1.9 0
vertex -2.1 1.9 7.33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0.7 0
vertex -2.1 1.9 7.33
vertex -2.1 0.7 7.33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.06 0.94 7.33
vertex -3.06 1.66 7.33
vertex -2.34 1.66 7.33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3.06 0.94 7.33
vertex -2.34 1.66 7.33
vertex -2.34 0.94 7.33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.06 0.94 9.53
vertex -2.34 0.94 9.53
vertex -2.34 1.66 9.53
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.06 0.94 9.53
vertex -2.34 1.66 9.53
vertex -3.06 1.66 9.53
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.06 0.94 7.33
vertex -2.34 0.94 7.33
vertex -2.34 0.94 9.53
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.06 0.94 7.33
vertex -2.34 0.94 9.53
vertex -3.06 0.94 9.53
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.34 1.66 7.33
vertex -3.06 1.66 7.33
vertex -3.06 1.66 9.53
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2.34 1.66 7.33
vertex -3.06 1.66 9.53
vertex -2.34 1.66 9.53
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.06 1.66 7.33
vertex -3.06 0.94 7.33
vertex -3.06 0.94 9.53
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.06 1.66 7.33
vertex -3.06 0.94 9.53
vertex -3.06 1.66 9.53
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.34 0.94 7.33
vertex -2.34 1.66 7.33
vertex -2.34 1.66 9.53
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.34 0.94 7.33
vertex -2.34 1.66 9.53
vertex -2.34 0.94 9.53
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 0.7 0
vertex -1.9 1.9 0
vertex -0.7 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1.9 0.7 0
vertex -0.7 1.9 0
vertex -0.7 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0.7 9.4
vertex -0.7 0.7 9.4
vertex -0.7 1.9 9.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0.7 9.4
vertex -0.7 1.9 9.4
vertex -1.9 1.9 9.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0.7 0
vertex -0.7 0.7 0
vertex -0.7 0.7 9.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0.7 0
vertex -0.7 0.7 9.4
vertex -1.9 0.7 9.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 1.9 0
vertex -1.9 1.9 0
vertex -1.9 1.9 9.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -0.7 1.9 0
vertex -1.9 1.9 9.4
vertex -0.7 1.9 9.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 1.9 0
vertex -1.9 0.7 0
vertex -1.9 0.7 9.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 1.9 0
vertex -1.9 0.7 9.4
vertex -1.9 1.9 9.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0.7 0
vertex -0.7 1.9 0
vertex -0.7 1.9 9.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0.7 0
vertex -0.7 1.9 9.4
vertex -0.7 0.7 9.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 10.1 0
vertex 0.7 11.3 0
vertex 1.9 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 10.1 0
vertex 1.9 11.3 0
vertex 1.9 10.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 10.1 3.82
vertex 1.9 10.1 3.82
vertex 1.9 11.3 3.82
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 10.1 3.82
vertex 1.9 11.3 3.82
vertex 0.7 11.3 3.82
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 10.1 0
vertex 1.9 10.1 0
vertex 1.9 10.1 3.82
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 10.1 0
vertex 1.9 10.1 3.82
vertex 0.7 10.1 3.82
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 11.3 0
vertex 0.7 11.3 0
vertex 0.7 11.3 3.82
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 11.3 0
vertex 0.7 11.3 3.82
vertex 1.9 11.3 3.82
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 11.3 0
vertex 0.7 10.1 0
vertex 0.7 10.1 3.82
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 11.3 0
vertex 0.7 10.1 3.82
vertex 0.7 11.3 3.82
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 10.1 0
vertex 1.9 11.3 0
vertex 1.9 11.3 3.82
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 10.1 0
vertex 1.9 11.3 3.82
vertex 1.9 10.1 3.82
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 10.1 0
vertex 2.1 11.3 0
vertex 3.3 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 10.1 0
vertex 3.3 11.3 0
vertex 3.3 10.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 10.1 2.83
vertex 3.3 10.1 2.83
vertex 3.3 11.3 2.83
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 10.1 2.83
vertex 3.3 11.3 2.83
vertex 2.1 11.3 2.83
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 10.1 0
vertex 3.3 10.1 0
vertex 3.3 10.1 2.83
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 10.1 0
vertex 3.3 10.1 2.83
vertex 2.1 10.1 2.83
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 11.3 0
vertex 2.1 11.3 0
vertex 2.1 11.3 2.83
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 11.3 0
vertex 2.1 11.3 2.83
vertex 3.3 11.3 2.83
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 11.3 0
vertex 2.1 10.1 0
vertex 2.1 10.1 2.83
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 11.3 0
vertex 2.1 10.1 2.83
vertex 2.1 11.3 2.83
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 10.1 0
vertex 3.3 11.3 0
vertex 3.3 11.3 2.83
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 10.1 0
vertex 3.3 11.3 2.83
vertex 3.3 10.1 2.83
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 8.7 0
vertex 0.7 9.9 0
vertex 1.9 9.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 8.7 0
vertex 1.9 9.9 0
vertex 1.9 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 8.7 2.79
vertex 1.9 8.7 2.79
vertex 1.9 9.9 2.79
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 8.7 2.79
vertex 1.9 9.9 2.79
vertex 0.7 9.9 2.79
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 8.7 0
vertex 1.9 8.7 0
vertex 1.9 8.7 2.79
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 8.7 0
vertex 1.9 8.7 2.79
vertex 0.7 8.7 2.79
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 9.9 0
vertex 0.7 9.9 0
vertex 0.7 9.9 2.79
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 9.9 0
vertex 0.7 9.9 2.79
vertex 1.9 9.9 2.79
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 9.9 0
vertex 0.7 8.7 0
vertex 0.7 8.7 2.79
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 9.9 0
vertex 0.7 8.7 2.79
vertex 0.7 9.9 2.79
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 8.7 0
vertex 1.9 9.9 0
vertex 1.9 9.9 2.79
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 8.7 0
vertex 1.9 9.9 2.79
vertex 1.9 8.7 2.79
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 8.7 0
vertex 2.1 9.9 0
vertex 3.3 9.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 8.7 0
vertex 3.3 9.9 0
vertex 3.3 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 8.7 2.07
vertex 3.3 8.7 2.07
vertex 3.3 9.9 2.07
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 8.7 2.07
vertex 3.3 9.9 2.07
vertex 2.1 9.9 2.07
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 8.7 0
vertex 3.3 8.7 0
vertex 3.3 8.7 2.07
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 8.7 0
vertex 3.3 8.7 2.07
vertex 2.1 8.7 2.07
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 9.9 0
vertex 2.1 9.9 0
vertex 2.1 9.9 2.07
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 9.9 0
vertex 2.1 9.9 2.07
vertex 3.3 9.9 2.07
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 9.9 0
vertex 2.1 8.7 0
vertex 2.1 8.7 2.07
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 9.9 0
vertex 2.1 8.7 2.07
vertex 2.1 9.9 2.07
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 8.7 0
vertex 3.3 9.9 0
vertex 3.3 9.9 2.07
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 8.7 0
vertex 3.3 9.9 2.07
vertex 3.3 8.7 2.07
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 4.7 0
vertex 0.7 7.3 0
vertex 3.3 7.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 4.7 0
vertex 3.3 7.3 0
vertex 3.3 4.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 4.7 6.44
vertex 3.3 4.7 6.44
vertex 3.3 7.3 6.44
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 4.7 6.44
vertex 3.3 7.3 6.44
vertex 0.7 7.3 6.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 4.7 0
vertex 3.3 4.7 0
vertex 3.3 4.7 6.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 4.7 0
vertex 3.3 4.7 6.44
vertex 0.7 4.7 6.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 7.3 0
vertex 0.7 7.3 0
vertex 0.7 7.3 6.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 7.3 0
vertex 0.7 7.3 6.44
vertex 3.3 7.3 6.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 7.3 0
vertex 0.7 4.7 0
vertex 0.7 4.7 6.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 7.3 0
vertex 0.7 4.7 6.44
vertex 0.7 7.3 6.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 4.7 0
vertex 3.3 7.3 0
vertex 3.3 7.3 6.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 4.7 0
vertex 3.3 7.3 6.44
vertex 3.3 4.7 6.44
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 2.1 0
vertex 0.7 3.3 0
vertex 1.9 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 2.1 0
vertex 1.9 3.3 0
vertex 1.9 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 2.1 11.08
vertex 1.9 2.1 11.08
vertex 1.9 3.3 11.08
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 2.1 11.08
vertex 1.9 3.3 11.08
vertex 0.7 3.3 11.08
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 2.1 0
vertex 1.9 2.1 0
vertex 1.9 2.1 11.08
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 2.1 0
vertex 1.9 2.1 11.08
vertex 0.7 2.1 11.08
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 3.3 0
vertex 0.7 3.3 0
vertex 0.7 3.3 11.08
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 3.3 0
vertex 0.7 3.3 11.08
vertex 1.9 3.3 11.08
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 3.3 0
vertex 0.7 2.1 0
vertex 0.7 2.1 11.08
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 3.3 0
vertex 0.7 2.1 11.08
vertex 0.7 3.3 11.08
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 2.1 0
vertex 1.9 3.3 0
vertex 1.9 3.3 11.08
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 2.1 0
vertex 1.9 3.3 11.08
vertex 1.9 2.1 11.08
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.94 2.34 11.08
vertex 0.94 3.06 11.08
vertex 1.66 3.06 11.08
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.94 2.34 11.08
vertex 1.66 3.06 11.08
vertex 1.66 2.34 11.08
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.94 2.34 14.4
vertex 1.66 2.34 14.4
vertex 1.66 3.06 14.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.94 2.34 14.4
vertex 1.66 3.06 14.4
vertex 0.94 3.06 14.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.94 2.34 11.08
vertex 1.66 2.34 11.08
vertex 1.66 2.34 14.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.94 2.34 11.08
vertex 1.66 2.34 14.4
vertex 0.94 2.34 14.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.66 3.06 11.08
vertex 0.94 3.06 11.08
vertex 0.94 3.06 14.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.66 3.06 11.08
vertex 0.94 3.06 14.4
vertex 1.66 3.06 14.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.94 3.06 11.08
vertex 0.94 2.34 11.08
vertex 0.94 2.34 14.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.94 3.06 11.08
vertex 0.94 2.34 14.4
vertex 0.94 3.06 14.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.66 2.34 11.08
vertex 1.66 3.06 11.08
vertex 1.66 3.06 14.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.66 2.34 11.08
vertex 1.66 3.06 14.4
vertex 1.66 2.34 14.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 2.1 0
vertex 2.1 3.3 0
vertex 3.3 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 2.1 0
vertex 3.3 3.3 0
vertex 3.3 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 2.1 10.39
vertex 3.3 2.1 10.39
vertex 3.3 3.3 10.39
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 2.1 10.39
vertex 3.3 3.3 10.39
vertex 2.1 3.3 10.39
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 2.1 0
vertex 3.3 2.1 0
vertex 3.3 2.1 10.39
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 2.1 0
vertex 3.3 2.1 10.39
vertex 2.1 2.1 10.39
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 3.3 0
vertex 2.1 3.3 0
vertex 2.1 3.3 10.39
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 3.3 0
vertex 2.1 3.3 10.39
vertex 3.3 3.3 10.39
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 3.3 0
vertex 2.1 2.1 0
vertex 2.1 2.1 10.39
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 3.3 0
vertex 2.1 2.1 10.39
vertex 2.1 3.3 10.39
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 2.1 0
vertex 3.3 3.3 0
vertex 3.3 3.3 10.39
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 2.1 0
vertex 3.3 3.3 10.39
vertex 3.3 2.1 10.39
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 0.7 0
vertex 0.7 1.9 0
vertex 1.9 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 0.7 0
vertex 1.9 1.9 0
vertex 1.9 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0.7 6.18
vertex 1.9 0.7 6.18
vertex 1.9 1.9 6.18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0.7 6.18
vertex 1.9 1.9 6.18
vertex 0.7 1.9 6.18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0.7 0
vertex 1.9 0.7 0
vertex 1.9 0.7 6.18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0.7 0
vertex 1.9 0.7 6.18
vertex 0.7 0.7 6.18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 1.9 0
vertex 0.7 1.9 0
vertex 0.7 1.9 6.18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 1.9 0
vertex 0.7 1.9 6.18
vertex 1.9 1.9 6.18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 1.9 0
vertex 0.7 0.7 0
vertex 0.7 0.7 6.18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 1.9 0
vertex 0.7 0.7 6.18
vertex 0.7 1.9 6.18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0.7 0
vertex 1.9 1.9 0
vertex 1.9 1.9 6.18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0.7 0
vertex 1.9 1.9 6.18
vertex 1.9 0.7 6.18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 0.7 0
vertex 2.1 1.9 0
vertex 3.3 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 0.7 0
vertex 3.3 1.9 0
vertex 3.3 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0.7 4.89
vertex 3.3 0.7 4.89
vertex 3.3 1.9 4.89
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0.7 4.89
vertex 3.3 1.9 4.89
vertex 2.1 1.9 4.89
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0.7 0
vertex 3.3 0.7 0
vertex 3.3 0.7 4.89
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0.7 0
vertex 3.3 0.7 4.89
vertex 2.1 0.7 4.89
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 1.9 0
vertex 2.1 1.9 0
vertex 2.1 1.9 4.89
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 1.9 0
vertex 2.1 1.9 4.89
vertex 3.3 1.9 4.89
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 1.9 0
vertex 2.1 0.7 0
vertex 2.1 0.7 4.89
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 1.9 0
vertex 2.1 0.7 4.89
vertex 2.1 1.9 4.89
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0.7 0
vertex 3.3 1.9 0
vertex 3.3 1.9 4.89
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0.7 0
vertex 3.3 1.9 4.89
vertex 3.3 0.7 4.89
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.8 -3.2 0
vertex 0.8 -0.8 0
vertex 3.2 -0.8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.8 -3.2 0
vertex 3.2 -0.8 0
vertex 3.2 -3.2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.8 -3.2 9
vertex 3.2 -3.2 9
vertex 3.2 -0.8 9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.8 -3.2 9
vertex 3.2 -0.8 9
vertex 0.8 -0.8 9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.8 -3.2 0
vertex 3.2 -3.2 0
vertex 3.2 -3.2 9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.8 -3.2 0
vertex 3.2 -3.2 9
vertex 0.8 -3.2 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.2 -0.8 0
vertex 0.8 -0.8 0
vertex 0.8 -0.8 9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.2 -0.8 0
vertex 0.8 -0.8 9
vertex 3.2 -0.8 9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.8 -0.8 0
vertex 0.8 -3.2 0
vertex 0.8 -3.2 9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.8 -0.8 0
vertex 0.8 -3.2 9
vertex 0.8 -0.8 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.2 -3.2 0
vertex 3.2 -0.8 0
vertex 3.2 -0.8 9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.2 -3.2 0
vertex 3.2 -0.8 9
vertex 3.2 -3.2 9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.15 -2.85 9
vertex 1.15 -1.15 9
vertex 2.85 -1.15 9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.15 -2.85 9
vertex 2.85 -1.15 9
vertex 2.85 -2.85 9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.15 -2.85 17.1
vertex 2.85 -2.85 17.1
vertex 2.85 -1.15 17.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.15 -2.85 17.1
vertex 2.85 -1.15 17.1
vertex 1.15 -1.15 17.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.15 -2.85 9
vertex 2.85 -2.85 9
vertex 2.85 -2.85 17.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.15 -2.85 9
vertex 2.85 -2.85 17.1
vertex 1.15 -2.85 17.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.85 -1.15 9
vertex 1.15 -1.15 9
vertex 1.15 -1.15 17.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.85 -1.15 9
vertex 1.15 -1.15 17.1
vertex 2.85 -1.15 17.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.15 -1.15 9
vertex 1.15 -2.85 9
vertex 1.15 -2.85 17.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.15 -1.15 9
vertex 1.15 -2.85 17.1
vertex 1.15 -1.15 17.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.85 -2.85 9
vertex 2.85 -1.15 9
vertex 2.85 -1.15 17.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.85 -2.85 9
vertex 2.85 -1.15 17.1
vertex 2.85 -2.85 17.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.55 -2.45 17.1
vertex 1.55 -1.55 17.1
vertex 2.45 -1.55 17.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.55 -2.45 17.1
vertex 2.45 -1.55 17.1
vertex 2.45 -2.45 17.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.55 -2.45 23.4
vertex 2.45 -2.45 23.4
vertex 2.45 -1.55 23.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.55 -2.45 23.4
vertex 2.45 -1.55 23.4
vertex 1.55 -1.55 23.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.55 -2.45 17.1
vertex 2.45 -2.45 17.1
vertex 2.45 -2.45 23.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.55 -2.45 17.1
vertex 2.45 -2.45 23.4
vertex 1.55 -2.45 23.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.45 -1.55 17.1
vertex 1.55 -1.55 17.1
vertex 1.55 -1.55 23.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.45 -1.55 17.1
vertex 1.55 -1.55 23.4
vertex 2.45 -1.55 23.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.55 -1.55 17.1
vertex 1.55 -2.45 17.1
vertex 1.55 -2.45 23.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.55 -1.55 17.1
vertex 1.55 -2.45 23.4
vertex 1.55 -1.55 23.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.45 -2.45 17.1
vertex 2.45 -1.55 17.1
vertex 2.45 -1.55 23.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.45 -2.45 17.1
vertex 2.45 -1.55 23.4
vertex 2.45 -2.45 23.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.94 -2.06 23.4
vertex 1.94 -1.94 23.4
vertex 2.06 -1.94 23.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.94 -2.06 23.4
vertex 2.06 -1.94 23.4
vertex 2.06 -2.06 23.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.94 -2.06 27.36
vertex 2.06 -2.06 27.36
vertex 2.06 -1.94 27.36
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.94 -2.06 27.36
vertex 2.06 -1.94 27.36
vertex 1.94 -1.94 27.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.94 -2.06 23.4
vertex 2.06 -2.06 23.4
vertex 2.06 -2.06 27.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.94 -2.06 23.4
vertex 2.06 -2.06 27.36
vertex 1.94 -2.06 27.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.06 -1.94 23.4
vertex 1.94 -1.94 23.4
vertex 1.94 -1.94 27.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.06 -1.94 23.4
vertex 1.94 -1.94 27.36
vertex 2.06 -1.94 27.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.94 -1.94 23.4
vertex 1.94 -2.06 23.4
vertex 1.94 -2.06 27.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.94 -1.94 23.4
vertex 1.94 -2.06 27.36
vertex 1.94 -1.94 27.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.06 -2.06 23.4
vertex 2.06 -1.94 23.4
vertex 2.06 -1.94 27.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.06 -2.06 23.4
vertex 2.06 -1.94 27.36
vertex 2.06 -2.06 27.36
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 -5.9 0
vertex 0.7 -4.7 0
vertex 1.9 -4.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 -5.9 0
vertex 1.9 -4.7 0
vertex 1.9 -5.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 -5.9 1.43
vertex 1.9 -5.9 1.43
vertex 1.9 -4.7 1.43
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 -5.9 1.43
vertex 1.9 -4.7 1.43
vertex 0.7 -4.7 1.43
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 -5.9 0
vertex 1.9 -5.9 0
vertex 1.9 -5.9 1.43
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 -5.9 0
vertex 1.9 -5.9 1.43
vertex 0.7 -5.9 1.43
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 -4.7 0
vertex 0.7 -4.7 0
vertex 0.7 -4.7 1.43
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 -4.7 0
vertex 0.7 -4.7 1.43
vertex 1.9 -4.7 1.43
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 -4.7 0
vertex 0.7 -5.9 0
vertex 0.7 -5.9 1.43
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 -4.7 0
vertex 0.7 -5.9 1.43
vertex 0.7 -4.7 1.43
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 -5.9 0
vertex 1.9 -4.7 0
vertex 1.9 -4.7 1.43
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 -5.9 0
vertex 1.9 -4.7 1.43
vertex 1.9 -5.9 1.43
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 -5.9 0
vertex 2.1 -4.7 0
vertex 3.3 -4.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 -5.9 0
vertex 3.3 -4.7 0
vertex 3.3 -5.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 -5.9 4.66
vertex 3.3 -5.9 4.66
vertex 3.3 -4.7 4.66
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 -5.9 4.66
vertex 3.3 -4.7 4.66
vertex 2.1 -4.7 4.66
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 -5.9 0
vertex 3.3 -5.9 0
vertex 3.3 -5.9 4.66
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 -5.9 0
vertex 3.3 -5.9 4.66
vertex 2.1 -5.9 4.66
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 -4.7 0
vertex 2.1 -4.7 0
vertex 2.1 -4.7 4.66
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 -4.7 0
vertex 2.1 -4.7 4.66
vertex 3.3 -4.7 4.66
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 -4.7 0
vertex 2.1 -5.9 0
vertex 2.1 -5.9 4.66
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 -4.7 0
vertex 2.1 -5.9 4.66
vertex 2.1 -4.7 4.66
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 -5.9 0
vertex 3.3 -4.7 0
vertex 3.3 -4.7 4.66
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 -5.9 0
vertex 3.3 -4.7 4.66
vertex 3.3 -5.9 4.66
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 -7.3 0
vertex 0.7 -6.1 0
vertex 1.9 -6.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0.7 -7.3 0
vertex 1.9 -6.1 0
vertex 1.9 -7.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 -7.3 4.59
vertex 1.9 -7.3 4.59
vertex 1.9 -6.1 4.59
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 -7.3 4.59
vertex 1.9 -6.1 4.59
vertex 0.7 -6.1 4.59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 -7.3 0
vertex 1.9 -7.3 0
vertex 1.9 -7.3 4.59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 -7.3 0
vertex 1.9 -7.3 4.59
vertex 0.7 -7.3 4.59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 -6.1 0
vertex 0.7 -6.1 0
vertex 0.7 -6.1 4.59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.9 -6.1 0
vertex 0.7 -6.1 4.59
vertex 1.9 -6.1 4.59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 -6.1 0
vertex 0.7 -7.3 0
vertex 0.7 -7.3 4.59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 -6.1 0
vertex 0.7 -7.3 4.59
vertex 0.7 -6.1 4.59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 -7.3 0
vertex 1.9 -6.1 0
vertex 1.9 -6.1 4.59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 -7.3 0
vertex 1.9 -6.1 4.59
vertex 1.9 -7.3 4.59
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 -7.3 0
vertex 2.1 -6.1 0
vertex 3.3 -6.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.1 -7.3 0
vertex 3.3 -6.1 0
vertex 3.3 -7.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 -7.3 4.87
vertex 3.3 -7.3 4.87
vertex 3.3 -6.1 4.87
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 -7.3 4.87
vertex 3.3 -6.1 4.87
vertex 2.1 -6.1 4.87
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 -7.3 0
vertex 3.3 -7.3 0
vertex 3.3 -7.3 4.87
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 -7.3 0
vertex 3.3 -7.3 4.87
vertex 2.1 -7.3 4.87
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 -6.1 0
vertex 2.1 -6.1 0
vertex 2.1 -6.1 4.87
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3.3 -6.1 0
vertex 2.1 -6.1 4.87
vertex 3.3 -6.1 4.87
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 -6.1 0
vertex 2.1 -7.3 0
vertex 2.1 -7.3 4.87
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 -6.1 0
vertex 2.1 -7.3 4.87
vertex 2.1 -6.1 4.87
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 -7.3 0
vertex 3.3 -6.1 0
vertex 3.3 -6.1 4.87
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 -7.3 0
vertex 3.3 -6.1 4.87
vertex 3.3 -7.3 4.87
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 10.1 0
vertex 4.7 11.3 0
vertex 7.3 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 10.1 0
vertex 7.3 11.3 0
vertex 7.3 10.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 10.1 1.83
vertex 7.3 10.1 1.83
vertex 7.3 11.3 1.83
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 10.1 1.83
vertex 7.3 11.3 1.83
vertex 4.7 11.3 1.83
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 10.1 0
vertex 7.3 10.1 0
vertex 7.3 10.1 1.83
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 10.1 0
vertex 7.3 10.1 1.83
vertex 4.7 10.1 1.83
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 11.3 0
vertex 4.7 11.3 0
vertex 4.7 11.3 1.83
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 11.3 0
vertex 4.7 11.3 1.83
vertex 7.3 11.3 1.83
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 11.3 0
vertex 4.7 10.1 0
vertex 4.7 10.1 1.83
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 11.3 0
vertex 4.7 10.1 1.83
vertex 4.7 11.3 1.83
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 10.1 0
vertex 7.3 11.3 0
vertex 7.3 11.3 1.83
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 10.1 0
vertex 7.3 11.3 1.83
vertex 7.3 10.1 1.83
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 8.7 0
vertex 4.7 9.9 0
vertex 7.3 9.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 8.7 0
vertex 7.3 9.9 0
vertex 7.3 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 8.7 1.24
vertex 7.3 8.7 1.24
vertex 7.3 9.9 1.24
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 8.7 1.24
vertex 7.3 9.9 1.24
vertex 4.7 9.9 1.24
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 8.7 0
vertex 7.3 8.7 0
vertex 7.3 8.7 1.24
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 8.7 0
vertex 7.3 8.7 1.24
vertex 4.7 8.7 1.24
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 9.9 0
vertex 4.7 9.9 0
vertex 4.7 9.9 1.24
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 9.9 0
vertex 4.7 9.9 1.24
vertex 7.3 9.9 1.24
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 9.9 0
vertex 4.7 8.7 0
vertex 4.7 8.7 1.24
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 9.9 0
vertex 4.7 8.7 1.24
vertex 4.7 9.9 1.24
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 8.7 0
vertex 7.3 9.9 0
vertex 7.3 9.9 1.24
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 8.7 0
vertex 7.3 9.9 1.24
vertex 7.3 8.7 1.24
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 6.1 0
vertex 4.7 7.3 0
vertex 7.3 7.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 6.1 0
vertex 7.3 7.3 0
vertex 7.3 6.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 6.1 3.68
vertex 7.3 6.1 3.68
vertex 7.3 7.3 3.68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 6.1 3.68
vertex 7.3 7.3 3.68
vertex 4.7 7.3 3.68
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 6.1 0
vertex 7.3 6.1 0
vertex 7.3 6.1 3.68
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 6.1 0
vertex 7.3 6.1 3.68
vertex 4.7 6.1 3.68
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 7.3 0
vertex 4.7 7.3 0
vertex 4.7 7.3 3.68
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 7.3 0
vertex 4.7 7.3 3.68
vertex 7.3 7.3 3.68
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 7.3 0
vertex 4.7 6.1 0
vertex 4.7 6.1 3.68
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 7.3 0
vertex 4.7 6.1 3.68
vertex 4.7 7.3 3.68
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 6.1 0
vertex 7.3 7.3 0
vertex 7.3 7.3 3.68
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 6.1 0
vertex 7.3 7.3 3.68
vertex 7.3 6.1 3.68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 4.7 0
vertex 4.7 5.9 0
vertex 7.3 5.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 4.7 0
vertex 7.3 5.9 0
vertex 7.3 4.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 4.7 3.3
vertex 7.3 4.7 3.3
vertex 7.3 5.9 3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 4.7 3.3
vertex 7.3 5.9 3.3
vertex 4.7 5.9 3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 4.7 0
vertex 7.3 4.7 0
vertex 7.3 4.7 3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 4.7 0
vertex 7.3 4.7 3.3
vertex 4.7 4.7 3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 5.9 0
vertex 4.7 5.9 0
vertex 4.7 5.9 3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 5.9 0
vertex 4.7 5.9 3.3
vertex 7.3 5.9 3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 5.9 0
vertex 4.7 4.7 0
vertex 4.7 4.7 3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 5.9 0
vertex 4.7 4.7 3.3
vertex 4.7 5.9 3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 4.7 0
vertex 7.3 5.9 0
vertex 7.3 5.9 3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 4.7 0
vertex 7.3 5.9 3.3
vertex 7.3 4.7 3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 2.1 0
vertex 4.7 3.3 0
vertex 7.3 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 2.1 0
vertex 7.3 3.3 0
vertex 7.3 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 2.1 3.39
vertex 7.3 2.1 3.39
vertex 7.3 3.3 3.39
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 2.1 3.39
vertex 7.3 3.3 3.39
vertex 4.7 3.3 3.39
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 2.1 0
vertex 7.3 2.1 0
vertex 7.3 2.1 3.39
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 2.1 0
vertex 7.3 2.1 3.39
vertex 4.7 2.1 3.39
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 3.3 0
vertex 4.7 3.3 0
vertex 4.7 3.3 3.39
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 3.3 0
vertex 4.7 3.3 3.39
vertex 7.3 3.3 3.39
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 3.3 0
vertex 4.7 2.1 0
vertex 4.7 2.1 3.39
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 3.3 0
vertex 4.7 2.1 3.39
vertex 4.7 3.3 3.39
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 2.1 0
vertex 7.3 3.3 0
vertex 7.3 3.3 3.39
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 2.1 0
vertex 7.3 3.3 3.39
vertex 7.3 2.1 3.39
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 0.7 0
vertex 4.7 1.9 0
vertex 7.3 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 0.7 0
vertex 7.3 1.9 0
vertex 7.3 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0.7 5.47
vertex 7.3 0.7 5.47
vertex 7.3 1.9 5.47
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0.7 5.47
vertex 7.3 1.9 5.47
vertex 4.7 1.9 5.47
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0.7 0
vertex 7.3 0.7 0
vertex 7.3 0.7 5.47
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0.7 0
vertex 7.3 0.7 5.47
vertex 4.7 0.7 5.47
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 1.9 0
vertex 4.7 1.9 0
vertex 4.7 1.9 5.47
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 1.9 0
vertex 4.7 1.9 5.47
vertex 7.3 1.9 5.47
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 1.9 0
vertex 4.7 0.7 0
vertex 4.7 0.7 5.47
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 1.9 0
vertex 4.7 0.7 5.47
vertex 4.7 1.9 5.47
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0.7 0
vertex 7.3 1.9 0
vertex 7.3 1.9 5.47
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0.7 0
vertex 7.3 1.9 5.47
vertex 7.3 0.7 5.47
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -1.9 0
vertex 4.7 -0.7 0
vertex 7.3 -0.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -1.9 0
vertex 7.3 -0.7 0
vertex 7.3 -1.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -1.9 6.25
vertex 7.3 -1.9 6.25
vertex 7.3 -0.7 6.25
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -1.9 6.25
vertex 7.3 -0.7 6.25
vertex 4.7 -0.7 6.25
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -1.9 0
vertex 7.3 -1.9 0
vertex 7.3 -1.9 6.25
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -1.9 0
vertex 7.3 -1.9 6.25
vertex 4.7 -1.9 6.25
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -0.7 0
vertex 4.7 -0.7 0
vertex 4.7 -0.7 6.25
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -0.7 0
vertex 4.7 -0.7 6.25
vertex 7.3 -0.7 6.25
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -0.7 0
vertex 4.7 -1.9 0
vertex 4.7 -1.9 6.25
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -0.7 0
vertex 4.7 -1.9 6.25
vertex 4.7 -0.7 6.25
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -1.9 0
vertex 7.3 -0.7 0
vertex 7.3 -0.7 6.25
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -1.9 0
vertex 7.3 -0.7 6.25
vertex 7.3 -1.9 6.25
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -3.3 0
vertex 4.7 -2.1 0
vertex 7.3 -2.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -3.3 0
vertex 7.3 -2.1 0
vertex 7.3 -3.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -3.3 2.61
vertex 7.3 -3.3 2.61
vertex 7.3 -2.1 2.61
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -3.3 2.61
vertex 7.3 -2.1 2.61
vertex 4.7 -2.1 2.61
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -3.3 0
vertex 7.3 -3.3 0
vertex 7.3 -3.3 2.61
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -3.3 0
vertex 7.3 -3.3 2.61
vertex 4.7 -3.3 2.61
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -2.1 0
vertex 4.7 -2.1 0
vertex 4.7 -2.1 2.61
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -2.1 0
vertex 4.7 -2.1 2.61
vertex 7.3 -2.1 2.61
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -2.1 0
vertex 4.7 -3.3 0
vertex 4.7 -3.3 2.61
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -2.1 0
vertex 4.7 -3.3 2.61
vertex 4.7 -2.1 2.61
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -3.3 0
vertex 7.3 -2.1 0
vertex 7.3 -2.1 2.61
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -3.3 0
vertex 7.3 -2.1 2.61
vertex 7.3 -3.3 2.61
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -5.9 0
vertex 4.7 -4.7 0
vertex 5.9 -4.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -5.9 0
vertex 5.9 -4.7 0
vertex 5.9 -5.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -5.9 1.77
vertex 5.9 -5.9 1.77
vertex 5.9 -4.7 1.77
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -5.9 1.77
vertex 5.9 -4.7 1.77
vertex 4.7 -4.7 1.77
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -5.9 0
vertex 5.9 -5.9 0
vertex 5.9 -5.9 1.77
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -5.9 0
vertex 5.9 -5.9 1.77
vertex 4.7 -5.9 1.77
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5.9 -4.7 0
vertex 4.7 -4.7 0
vertex 4.7 -4.7 1.77
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5.9 -4.7 0
vertex 4.7 -4.7 1.77
vertex 5.9 -4.7 1.77
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -4.7 0
vertex 4.7 -5.9 0
vertex 4.7 -5.9 1.77
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -4.7 0
vertex 4.7 -5.9 1.77
vertex 4.7 -4.7 1.77
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 -5.9 0
vertex 5.9 -4.7 0
vertex 5.9 -4.7 1.77
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 -5.9 0
vertex 5.9 -4.7 1.77
vertex 5.9 -5.9 1.77
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6.1 -5.9 0
vertex 6.1 -4.7 0
vertex 7.3 -4.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6.1 -5.9 0
vertex 7.3 -4.7 0
vertex 7.3 -5.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 -5.9 3.75
vertex 7.3 -5.9 3.75
vertex 7.3 -4.7 3.75
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 -5.9 3.75
vertex 7.3 -4.7 3.75
vertex 6.1 -4.7 3.75
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 -5.9 0
vertex 7.3 -5.9 0
vertex 7.3 -5.9 3.75
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 -5.9 0
vertex 7.3 -5.9 3.75
vertex 6.1 -5.9 3.75
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -4.7 0
vertex 6.1 -4.7 0
vertex 6.1 -4.7 3.75
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -4.7 0
vertex 6.1 -4.7 3.75
vertex 7.3 -4.7 3.75
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 -4.7 0
vertex 6.1 -5.9 0
vertex 6.1 -5.9 3.75
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 -4.7 0
vertex 6.1 -5.9 3.75
vertex 6.1 -4.7 3.75
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -5.9 0
vertex 7.3 -4.7 0
vertex 7.3 -4.7 3.75
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -5.9 0
vertex 7.3 -4.7 3.75
vertex 7.3 -5.9 3.75
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -7.3 0
vertex 4.7 -6.1 0
vertex 5.9 -6.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -7.3 0
vertex 5.9 -6.1 0
vertex 5.9 -7.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -7.3 1.55
vertex 5.9 -7.3 1.55
vertex 5.9 -6.1 1.55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -7.3 1.55
vertex 5.9 -6.1 1.55
vertex 4.7 -6.1 1.55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -7.3 0
vertex 5.9 -7.3 0
vertex 5.9 -7.3 1.55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -7.3 0
vertex 5.9 -7.3 1.55
vertex 4.7 -7.3 1.55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5.9 -6.1 0
vertex 4.7 -6.1 0
vertex 4.7 -6.1 1.55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5.9 -6.1 0
vertex 4.7 -6.1 1.55
vertex 5.9 -6.1 1.55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -6.1 0
vertex 4.7 -7.3 0
vertex 4.7 -7.3 1.55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -6.1 0
vertex 4.7 -7.3 1.55
vertex 4.7 -6.1 1.55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 -7.3 0
vertex 5.9 -6.1 0
vertex 5.9 -6.1 1.55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 -7.3 0
vertex 5.9 -6.1 1.55
vertex 5.9 -7.3 1.55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6.1 -7.3 0
vertex 6.1 -6.1 0
vertex 7.3 -6.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6.1 -7.3 0
vertex 7.3 -6.1 0
vertex 7.3 -7.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 -7.3 4.37
vertex 7.3 -7.3 4.37
vertex 7.3 -6.1 4.37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 -7.3 4.37
vertex 7.3 -6.1 4.37
vertex 6.1 -6.1 4.37
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 -7.3 0
vertex 7.3 -7.3 0
vertex 7.3 -7.3 4.37
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 -7.3 0
vertex 7.3 -7.3 4.37
vertex 6.1 -7.3 4.37
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -6.1 0
vertex 6.1 -6.1 0
vertex 6.1 -6.1 4.37
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -6.1 0
vertex 6.1 -6.1 4.37
vertex 7.3 -6.1 4.37
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 -6.1 0
vertex 6.1 -7.3 0
vertex 6.1 -7.3 4.37
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 -6.1 0
vertex 6.1 -7.3 4.37
vertex 6.1 -6.1 4.37
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -7.3 0
vertex 7.3 -6.1 0
vertex 7.3 -6.1 4.37
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -7.3 0
vertex 7.3 -6.1 4.37
vertex 7.3 -7.3 4.37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -9.9 0
vertex 4.7 -8.7 0
vertex 7.3 -8.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -9.9 0
vertex 7.3 -8.7 0
vertex 7.3 -9.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -9.9 3.54
vertex 7.3 -9.9 3.54
vertex 7.3 -8.7 3.54
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -9.9 3.54
vertex 7.3 -8.7 3.54
vertex 4.7 -8.7 3.54
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -9.9 0
vertex 7.3 -9.9 0
vertex 7.3 -9.9 3.54
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -9.9 0
vertex 7.3 -9.9 3.54
vertex 4.7 -9.9 3.54
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -8.7 0
vertex 4.7 -8.7 0
vertex 4.7 -8.7 3.54
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -8.7 0
vertex 4.7 -8.7 3.54
vertex 7.3 -8.7 3.54
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -8.7 0
vertex 4.7 -9.9 0
vertex 4.7 -9.9 3.54
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -8.7 0
vertex 4.7 -9.9 3.54
vertex 4.7 -8.7 3.54
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -9.9 0
vertex 7.3 -8.7 0
vertex 7.3 -8.7 3.54
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -9.9 0
vertex 7.3 -8.7 3.54
vertex 7.3 -9.9 3.54
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -11.3 0
vertex 4.7 -10.1 0
vertex 7.3 -10.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4.7 -11.3 0
vertex 7.3 -10.1 0
vertex 7.3 -11.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -11.3 1.44
vertex 7.3 -11.3 1.44
vertex 7.3 -10.1 1.44
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 -11.3 1.44
vertex 7.3 -10.1 1.44
vertex 4.7 -10.1 1.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -11.3 0
vertex 7.3 -11.3 0
vertex 7.3 -11.3 1.44
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 -11.3 0
vertex 7.3 -11.3 1.44
vertex 4.7 -11.3 1.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -10.1 0
vertex 4.7 -10.1 0
vertex 4.7 -10.1 1.44
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7.3 -10.1 0
vertex 4.7 -10.1 1.44
vertex 7.3 -10.1 1.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -10.1 0
vertex 4.7 -11.3 0
vertex 4.7 -11.3 1.44
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 -10.1 0
vertex 4.7 -11.3 1.44
vertex 4.7 -10.1 1.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -11.3 0
vertex 7.3 -10.1 0
vertex 7.3 -10.1 1.44
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 -11.3 0
vertex 7.3 -10.1 1.44
vertex 7.3 -11.3 1.44
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 10.1 0
vertex 8.7 11.3 0
vertex 9.9 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 10.1 0
vertex 9.9 11.3 0
vertex 9.9 10.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 10.1 1.65
vertex 9.9 10.1 1.65
vertex 9.9 11.3 1.65
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 10.1 1.65
vertex 9.9 11.3 1.65
vertex 8.7 11.3 1.65
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 10.1 0
vertex 9.9 10.1 0
vertex 9.9 10.1 1.65
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 10.1 0
vertex 9.9 10.1 1.65
vertex 8.7 10.1 1.65
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 11.3 0
vertex 8.7 11.3 0
vertex 8.7 11.3 1.65
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 11.3 0
vertex 8.7 11.3 1.65
vertex 9.9 11.3 1.65
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 11.3 0
vertex 8.7 10.1 0
vertex 8.7 10.1 1.65
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 11.3 0
vertex 8.7 10.1 1.65
vertex 8.7 11.3 1.65
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 10.1 0
vertex 9.9 11.3 0
vertex 9.9 11.3 1.65
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 10.1 0
vertex 9.9 11.3 1.65
vertex 9.9 10.1 1.65
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 10.1 0
vertex 10.1 11.3 0
vertex 11.3 11.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 10.1 0
vertex 11.3 11.3 0
vertex 11.3 10.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 10.1 1.3
vertex 11.3 10.1 1.3
vertex 11.3 11.3 1.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 10.1 1.3
vertex 11.3 11.3 1.3
vertex 10.1 11.3 1.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 10.1 0
vertex 11.3 10.1 0
vertex 11.3 10.1 1.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 10.1 0
vertex 11.3 10.1 1.3
vertex 10.1 10.1 1.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 11.3 0
vertex 10.1 11.3 0
vertex 10.1 11.3 1.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 11.3 0
vertex 10.1 11.3 1.3
vertex 11.3 11.3 1.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 11.3 0
vertex 10.1 10.1 0
vertex 10.1 10.1 1.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 11.3 0
vertex 10.1 10.1 1.3
vertex 10.1 11.3 1.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 10.1 0
vertex 11.3 11.3 0
vertex 11.3 11.3 1.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 10.1 0
vertex 11.3 11.3 1.3
vertex 11.3 10.1 1.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 8.7 0
vertex 8.7 9.9 0
vertex 9.9 9.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 8.7 0
vertex 9.9 9.9 0
vertex 9.9 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 8.7 1.25
vertex 9.9 8.7 1.25
vertex 9.9 9.9 1.25
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 8.7 1.25
vertex 9.9 9.9 1.25
vertex 8.7 9.9 1.25
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 8.7 0
vertex 9.9 8.7 0
vertex 9.9 8.7 1.25
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 8.7 0
vertex 9.9 8.7 1.25
vertex 8.7 8.7 1.25
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 9.9 0
vertex 8.7 9.9 0
vertex 8.7 9.9 1.25
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 9.9 0
vertex 8.7 9.9 1.25
vertex 9.9 9.9 1.25
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 9.9 0
vertex 8.7 8.7 0
vertex 8.7 8.7 1.25
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 9.9 0
vertex 8.7 8.7 1.25
vertex 8.7 9.9 1.25
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 8.7 0
vertex 9.9 9.9 0
vertex 9.9 9.9 1.25
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 8.7 0
vertex 9.9 9.9 1.25
vertex 9.9 8.7 1.25
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 8.7 0
vertex 10.1 9.9 0
vertex 11.3 9.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 8.7 0
vertex 11.3 9.9 0
vertex 11.3 8.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 8.7 2.91
vertex 11.3 8.7 2.91
vertex 11.3 9.9 2.91
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 8.7 2.91
vertex 11.3 9.9 2.91
vertex 10.1 9.9 2.91
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 8.7 0
vertex 11.3 8.7 0
vertex 11.3 8.7 2.91
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 8.7 0
vertex 11.3 8.7 2.91
vertex 10.1 8.7 2.91
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 9.9 0
vertex 10.1 9.9 0
vertex 10.1 9.9 2.91
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 9.9 0
vertex 10.1 9.9 2.91
vertex 11.3 9.9 2.91
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 9.9 0
vertex 10.1 8.7 0
vertex 10.1 8.7 2.91
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 9.9 0
vertex 10.1 8.7 2.91
vertex 10.1 9.9 2.91
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 8.7 0
vertex 11.3 9.9 0
vertex 11.3 9.9 2.91
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 8.7 0
vertex 11.3 9.9 2.91
vertex 11.3 8.7 2.91
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 4.7 0
vertex 8.7 7.3 0
vertex 11.3 7.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 4.7 0
vertex 11.3 7.3 0
vertex 11.3 4.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 4.7 1.62
vertex 11.3 4.7 1.62
vertex 11.3 7.3 1.62
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 4.7 1.62
vertex 11.3 7.3 1.62
vertex 8.7 7.3 1.62
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 4.7 0
vertex 11.3 4.7 0
vertex 11.3 4.7 1.62
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 4.7 0
vertex 11.3 4.7 1.62
vertex 8.7 4.7 1.62
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 7.3 0
vertex 8.7 7.3 0
vertex 8.7 7.3 1.62
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 7.3 0
vertex 8.7 7.3 1.62
vertex 11.3 7.3 1.62
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 7.3 0
vertex 8.7 4.7 0
vertex 8.7 4.7 1.62
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 7.3 0
vertex 8.7 4.7 1.62
vertex 8.7 7.3 1.62
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 4.7 0
vertex 11.3 7.3 0
vertex 11.3 7.3 1.62
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 4.7 0
vertex 11.3 7.3 1.62
vertex 11.3 4.7 1.62
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 2.1 0
vertex 8.7 3.3 0
vertex 9.9 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 2.1 0
vertex 9.9 3.3 0
vertex 9.9 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 2.1 1.46
vertex 9.9 2.1 1.46
vertex 9.9 3.3 1.46
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 2.1 1.46
vertex 9.9 3.3 1.46
vertex 8.7 3.3 1.46
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 2.1 0
vertex 9.9 2.1 0
vertex 9.9 2.1 1.46
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 2.1 0
vertex 9.9 2.1 1.46
vertex 8.7 2.1 1.46
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 3.3 0
vertex 8.7 3.3 0
vertex 8.7 3.3 1.46
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 3.3 0
vertex 8.7 3.3 1.46
vertex 9.9 3.3 1.46
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 3.3 0
vertex 8.7 2.1 0
vertex 8.7 2.1 1.46
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 3.3 0
vertex 8.7 2.1 1.46
vertex 8.7 3.3 1.46
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 2.1 0
vertex 9.9 3.3 0
vertex 9.9 3.3 1.46
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 2.1 0
vertex 9.9 3.3 1.46
vertex 9.9 2.1 1.46
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 2.1 0
vertex 10.1 3.3 0
vertex 11.3 3.3 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 2.1 0
vertex 11.3 3.3 0
vertex 11.3 2.1 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 2.1 2.92
vertex 11.3 2.1 2.92
vertex 11.3 3.3 2.92
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 2.1 2.92
vertex 11.3 3.3 2.92
vertex 10.1 3.3 2.92
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 2.1 0
vertex 11.3 2.1 0
vertex 11.3 2.1 2.92
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 2.1 0
vertex 11.3 2.1 2.92
vertex 10.1 2.1 2.92
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 3.3 0
vertex 10.1 3.3 0
vertex 10.1 3.3 2.92
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 3.3 0
vertex 10.1 3.3 2.92
vertex 11.3 3.3 2.92
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 3.3 0
vertex 10.1 2.1 0
vertex 10.1 2.1 2.92
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 3.3 0
vertex 10.1 2.1 2.92
vertex 10.1 3.3 2.92
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 2.1 0
vertex 11.3 3.3 0
vertex 11.3 3.3 2.92
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 2.1 0
vertex 11.3 3.3 2.92
vertex 11.3 2.1 2.92
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 0.7 0
vertex 8.7 1.9 0
vertex 9.9 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 0.7 0
vertex 9.9 1.9 0
vertex 9.9 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0.7 4.2
vertex 9.9 0.7 4.2
vertex 9.9 1.9 4.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0.7 4.2
vertex 9.9 1.9 4.2
vertex 8.7 1.9 4.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0.7 0
vertex 9.9 0.7 0
vertex 9.9 0.7 4.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0.7 0
vertex 9.9 0.7 4.2
vertex 8.7 0.7 4.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 1.9 0
vertex 8.7 1.9 0
vertex 8.7 1.9 4.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 1.9 0
vertex 8.7 1.9 4.2
vertex 9.9 1.9 4.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 1.9 0
vertex 8.7 0.7 0
vertex 8.7 0.7 4.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 1.9 0
vertex 8.7 0.7 4.2
vertex 8.7 1.9 4.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0.7 0
vertex 9.9 1.9 0
vertex 9.9 1.9 4.2
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0.7 0
vertex 9.9 1.9 4.2
vertex 9.9 0.7 4.2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 0.7 0
vertex 10.1 1.9 0
vertex 11.3 1.9 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 0.7 0
vertex 11.3 1.9 0
vertex 11.3 0.7 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0.7 0.84
vertex 11.3 0.7 0.84
vertex 11.3 1.9 0.84
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0.7 0.84
vertex 11.3 1.9 0.84
vertex 10.1 1.9 0.84
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0.7 0
vertex 11.3 0.7 0
vertex 11.3 0.7 0.84
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0.7 0
vertex 11.3 0.7 0.84
vertex 10.1 0.7 0.84
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 1.9 0
vertex 10.1 1.9 0
vertex 10.1 1.9 0.84
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 1.9 0
vertex 10.1 1.9 0.84
vertex 11.3 1.9 0.84
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 1.9 0
vertex 10.1 0.7 0
vertex 10.1 0.7 0.84
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 1.9 0
vertex 10.1 0.7 0.84
vertex 10.1 1.9 0.84
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0.7 0
vertex 11.3 1.9 0
vertex 11.3 1.9 0.84
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0.7 0
vertex 11.3 1.9 0.84
vertex 11.3 0.7 0.84
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -3.3 0
vertex 8.7 -0.7 0
vertex 11.3 -0.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -3.3 0
vertex 11.3 -0.7 0
vertex 11.3 -3.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -3.3 3.36
vertex 11.3 -3.3 3.36
vertex 11.3 -0.7 3.36
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -3.3 3.36
vertex 11.3 -0.7 3.36
vertex 8.7 -0.7 3.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -3.3 0
vertex 11.3 -3.3 0
vertex 11.3 -3.3 3.36
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -3.3 0
vertex 11.3 -3.3 3.36
vertex 8.7 -3.3 3.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -0.7 0
vertex 8.7 -0.7 0
vertex 8.7 -0.7 3.36
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -0.7 0
vertex 8.7 -0.7 3.36
vertex 11.3 -0.7 3.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -0.7 0
vertex 8.7 -3.3 0
vertex 8.7 -3.3 3.36
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -0.7 0
vertex 8.7 -3.3 3.36
vertex 8.7 -0.7 3.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -3.3 0
vertex 11.3 -0.7 0
vertex 11.3 -0.7 3.36
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -3.3 0
vertex 11.3 -0.7 3.36
vertex 11.3 -3.3 3.36
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -5.9 0
vertex 8.7 -4.7 0
vertex 9.9 -4.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -5.9 0
vertex 9.9 -4.7 0
vertex 9.9 -5.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -5.9 0.87
vertex 9.9 -5.9 0.87
vertex 9.9 -4.7 0.87
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -5.9 0.87
vertex 9.9 -4.7 0.87
vertex 8.7 -4.7 0.87
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -5.9 0
vertex 9.9 -5.9 0
vertex 9.9 -5.9 0.87
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -5.9 0
vertex 9.9 -5.9 0.87
vertex 8.7 -5.9 0.87
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 -4.7 0
vertex 8.7 -4.7 0
vertex 8.7 -4.7 0.87
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 -4.7 0
vertex 8.7 -4.7 0.87
vertex 9.9 -4.7 0.87
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -4.7 0
vertex 8.7 -5.9 0
vertex 8.7 -5.9 0.87
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -4.7 0
vertex 8.7 -5.9 0.87
vertex 8.7 -4.7 0.87
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 -5.9 0
vertex 9.9 -4.7 0
vertex 9.9 -4.7 0.87
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 -5.9 0
vertex 9.9 -4.7 0.87
vertex 9.9 -5.9 0.87
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 -5.9 0
vertex 10.1 -4.7 0
vertex 11.3 -4.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 -5.9 0
vertex 11.3 -4.7 0
vertex 11.3 -5.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 -5.9 0.69
vertex 11.3 -5.9 0.69
vertex 11.3 -4.7 0.69
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 -5.9 0.69
vertex 11.3 -4.7 0.69
vertex 10.1 -4.7 0.69
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 -5.9 0
vertex 11.3 -5.9 0
vertex 11.3 -5.9 0.69
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 -5.9 0
vertex 11.3 -5.9 0.69
vertex 10.1 -5.9 0.69
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -4.7 0
vertex 10.1 -4.7 0
vertex 10.1 -4.7 0.69
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -4.7 0
vertex 10.1 -4.7 0.69
vertex 11.3 -4.7 0.69
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 -4.7 0
vertex 10.1 -5.9 0
vertex 10.1 -5.9 0.69
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 -4.7 0
vertex 10.1 -5.9 0.69
vertex 10.1 -4.7 0.69
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -5.9 0
vertex 11.3 -4.7 0
vertex 11.3 -4.7 0.69
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -5.9 0
vertex 11.3 -4.7 0.69
vertex 11.3 -5.9 0.69
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -7.3 0
vertex 8.7 -6.1 0
vertex 9.9 -6.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -7.3 0
vertex 9.9 -6.1 0
vertex 9.9 -7.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -7.3 2.78
vertex 9.9 -7.3 2.78
vertex 9.9 -6.1 2.78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -7.3 2.78
vertex 9.9 -6.1 2.78
vertex 8.7 -6.1 2.78
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -7.3 0
vertex 9.9 -7.3 0
vertex 9.9 -7.3 2.78
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -7.3 0
vertex 9.9 -7.3 2.78
vertex 8.7 -7.3 2.78
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 -6.1 0
vertex 8.7 -6.1 0
vertex 8.7 -6.1 2.78
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9.9 -6.1 0
vertex 8.7 -6.1 2.78
vertex 9.9 -6.1 2.78
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -6.1 0
vertex 8.7 -7.3 0
vertex 8.7 -7.3 2.78
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -6.1 0
vertex 8.7 -7.3 2.78
vertex 8.7 -6.1 2.78
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 -7.3 0
vertex 9.9 -6.1 0
vertex 9.9 -6.1 2.78
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 -7.3 0
vertex 9.9 -6.1 2.78
vertex 9.9 -7.3 2.78
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 -7.3 0
vertex 10.1 -6.1 0
vertex 11.3 -6.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10.1 -7.3 0
vertex 11.3 -6.1 0
vertex 11.3 -7.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 -7.3 1.4
vertex 11.3 -7.3 1.4
vertex 11.3 -6.1 1.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 -7.3 1.4
vertex 11.3 -6.1 1.4
vertex 10.1 -6.1 1.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 -7.3 0
vertex 11.3 -7.3 0
vertex 11.3 -7.3 1.4
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 -7.3 0
vertex 11.3 -7.3 1.4
vertex 10.1 -7.3 1.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -6.1 0
vertex 10.1 -6.1 0
vertex 10.1 -6.1 1.4
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -6.1 0
vertex 10.1 -6.1 1.4
vertex 11.3 -6.1 1.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 -6.1 0
vertex 10.1 -7.3 0
vertex 10.1 -7.3 1.4
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 -6.1 0
vertex 10.1 -7.3 1.4
vertex 10.1 -6.1 1.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -7.3 0
vertex 11.3 -6.1 0
vertex 11.3 -6.1 1.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -7.3 0
vertex 11.3 -6.1 1.4
vertex 11.3 -7.3 1.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -9.9 0
vertex 8.7 -8.7 0
vertex 11.3 -8.7 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -9.9 0
vertex 11.3 -8.7 0
vertex 11.3 -9.9 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -9.9 2.35
vertex 11.3 -9.9 2.35
vertex 11.3 -8.7 2.35
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -9.9 2.35
vertex 11.3 -8.7 2.35
vertex 8.7 -8.7 2.35
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -9.9 0
vertex 11.3 -9.9 0
vertex 11.3 -9.9 2.35
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -9.9 0
vertex 11.3 -9.9 2.35
vertex 8.7 -9.9 2.35
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -8.7 0
vertex 8.7 -8.7 0
vertex 8.7 -8.7 2.35
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -8.7 0
vertex 8.7 -8.7 2.35
vertex 11.3 -8.7 2.35
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -8.7 0
vertex 8.7 -9.9 0
vertex 8.7 -9.9 2.35
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -8.7 0
vertex 8.7 -9.9 2.35
vertex 8.7 -8.7 2.35
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -9.9 0
vertex 11.3 -8.7 0
vertex 11.3 -8.7 2.35
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -9.9 0
vertex 11.3 -8.7 2.35
vertex 11.3 -9.9 2.35
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -11.3 0
vertex 8.7 -10.1 0
vertex 11.3 -10.1 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8.7 -11.3 0
vertex 11.3 -10.1 0
vertex 11.3 -11.3 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -11.3 2.63
vertex 11.3 -11.3 2.63
vertex 11.3 -10.1 2.63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 -11.3 2.63
vertex 11.3 -10.1 2.63
vertex 8.7 -10.1 2.63
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -11.3 0
vertex 11.3 -11.3 0
vertex 11.3 -11.3 2.63
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 -11.3 0
vertex 11.3 -11.3 2.63
vertex 8.7 -11.3 2.63
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -10.1 0
vertex 8.7 -10.1 0
vertex 8.7 -10.1 2.63
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11.3 -10.1 0
vertex 8.7 -10.1 2.63
vertex 11.3 -10.1 2.63
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -10.1 0
vertex 8.7 -11.3 0
vertex 8.7 -11.3 2.63
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 -10.1 0
vertex 8.7 -11.3 2.63
vertex 8.7 -10.1 2.63
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -11.3 0
vertex 11.3 -10.1 0
vertex 11.3 -10.1 2.63
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 -11.3 0
vertex 11.3 -10.1 2.63
vertex 11.3 -11.3 2.63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -0.61 -0.4
vertex -12 12 -0.4
vertex -11 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -0.61 -0.4
vertex -11 12 -0.4
vertex -11 -0.61 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -0.61 0
vertex -11 -0.61 0
vertex -11 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -0.61 0
vertex -11 12 0
vertex -12 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -0.61 -0.4
vertex -11 -0.61 -0.4
vertex -11 -0.61 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -0.61 -0.4
vertex -11 -0.61 0
vertex -12 -0.61 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 12 -0.4
vertex -12 12 -0.4
vertex -12 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 12 -0.4
vertex -12 12 0
vertex -11 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 12 -0.4
vertex -12 -0.61 -0.4
vertex -12 -0.61 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 12 -0.4
vertex -12 -0.61 0
vertex -12 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -0.61 -0.4
vertex -11 12 -0.4
vertex -11 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -0.61 -0.4
vertex -11 12 0
vertex -11 -0.61 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -12 -0.4
vertex -12 -5.41 -0.4
vertex -11 -5.41 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -12 -12 -0.4
vertex -11 -5.41 -0.4
vertex -11 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -12 0
vertex -11 -12 0
vertex -11 -5.41 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -12 0
vertex -11 -5.41 0
vertex -12 -5.41 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -12 -0.4
vertex -11 -12 -0.4
vertex -11 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -12 -0.4
vertex -11 -12 0
vertex -12 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 -5.41 -0.4
vertex -12 -5.41 -0.4
vertex -12 -5.41 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 -5.41 -0.4
vertex -12 -5.41 0
vertex -11 -5.41 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -5.41 -0.4
vertex -12 -12 -0.4
vertex -12 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -5.41 -0.4
vertex -12 -12 0
vertex -12 -5.41 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -12 -0.4
vertex -11 -5.41 -0.4
vertex -11 -5.41 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -12 -0.4
vertex -11 -5.41 0
vertex -11 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -0.93 -0.4
vertex -11 12 -0.4
vertex -10 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -0.93 -0.4
vertex -10 12 -0.4
vertex -10 -0.93 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -0.93 0
vertex -10 -0.93 0
vertex -10 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -0.93 0
vertex -10 12 0
vertex -11 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -0.93 -0.4
vertex -10 -0.93 -0.4
vertex -10 -0.93 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -0.93 -0.4
vertex -10 -0.93 0
vertex -11 -0.93 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 12 -0.4
vertex -11 12 -0.4
vertex -11 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 12 -0.4
vertex -11 12 0
vertex -10 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 12 -0.4
vertex -11 -0.93 -0.4
vertex -11 -0.93 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 12 -0.4
vertex -11 -0.93 0
vertex -11 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -0.93 -0.4
vertex -10 12 -0.4
vertex -10 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -0.93 -0.4
vertex -10 12 0
vertex -10 -0.93 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -12 -0.4
vertex -11 -5.73 -0.4
vertex -10 -5.73 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -12 -0.4
vertex -10 -5.73 -0.4
vertex -10 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -12 0
vertex -10 -12 0
vertex -10 -5.73 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -12 0
vertex -10 -5.73 0
vertex -11 -5.73 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -12 -0.4
vertex -10 -12 -0.4
vertex -10 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -12 -0.4
vertex -10 -12 0
vertex -11 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 -5.73 -0.4
vertex -11 -5.73 -0.4
vertex -11 -5.73 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 -5.73 -0.4
vertex -11 -5.73 0
vertex -10 -5.73 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -5.73 -0.4
vertex -11 -12 -0.4
vertex -11 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -5.73 -0.4
vertex -11 -12 0
vertex -11 -5.73 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -12 -0.4
vertex -10 -5.73 -0.4
vertex -10 -5.73 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -12 -0.4
vertex -10 -5.73 0
vertex -10 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -1.31 -0.4
vertex -10 12 -0.4
vertex -9 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -1.31 -0.4
vertex -9 12 -0.4
vertex -9 -1.31 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -1.31 0
vertex -9 -1.31 0
vertex -9 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -1.31 0
vertex -9 12 0
vertex -10 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -1.31 -0.4
vertex -9 -1.31 -0.4
vertex -9 -1.31 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -1.31 -0.4
vertex -9 -1.31 0
vertex -10 -1.31 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 12 -0.4
vertex -10 12 -0.4
vertex -10 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 12 -0.4
vertex -10 12 0
vertex -9 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 12 -0.4
vertex -10 -1.31 -0.4
vertex -10 -1.31 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 12 -0.4
vertex -10 -1.31 0
vertex -10 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -1.31 -0.4
vertex -9 12 -0.4
vertex -9 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -1.31 -0.4
vertex -9 12 0
vertex -9 -1.31 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -12 -0.4
vertex -10 -6.11 -0.4
vertex -9 -6.11 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -12 -0.4
vertex -9 -6.11 -0.4
vertex -9 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -12 0
vertex -9 -12 0
vertex -9 -6.11 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -12 0
vertex -9 -6.11 0
vertex -10 -6.11 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -12 -0.4
vertex -9 -12 -0.4
vertex -9 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -12 -0.4
vertex -9 -12 0
vertex -10 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 -6.11 -0.4
vertex -10 -6.11 -0.4
vertex -10 -6.11 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 -6.11 -0.4
vertex -10 -6.11 0
vertex -9 -6.11 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 -6.11 -0.4
vertex -10 -12 -0.4
vertex -10 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 -6.11 -0.4
vertex -10 -12 0
vertex -10 -6.11 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -12 -0.4
vertex -9 -6.11 -0.4
vertex -9 -6.11 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -12 -0.4
vertex -9 -6.11 0
vertex -9 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -1.76 -0.4
vertex -9 12 -0.4
vertex -8 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -1.76 -0.4
vertex -8 12 -0.4
vertex -8 -1.76 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -1.76 0
vertex -8 -1.76 0
vertex -8 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -1.76 0
vertex -8 12 0
vertex -9 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -1.76 -0.4
vertex -8 -1.76 -0.4
vertex -8 -1.76 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -1.76 -0.4
vertex -8 -1.76 0
vertex -9 -1.76 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 12 -0.4
vertex -9 12 -0.4
vertex -9 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 12 -0.4
vertex -9 12 0
vertex -8 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 12 -0.4
vertex -9 -1.76 -0.4
vertex -9 -1.76 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 12 -0.4
vertex -9 -1.76 0
vertex -9 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -1.76 -0.4
vertex -8 12 -0.4
vertex -8 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -1.76 -0.4
vertex -8 12 0
vertex -8 -1.76 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -12 -0.4
vertex -9 -6.56 -0.4
vertex -8 -6.56 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -12 -0.4
vertex -8 -6.56 -0.4
vertex -8 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -12 0
vertex -8 -12 0
vertex -8 -6.56 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -12 0
vertex -8 -6.56 0
vertex -9 -6.56 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -12 -0.4
vertex -8 -12 -0.4
vertex -8 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -12 -0.4
vertex -8 -12 0
vertex -9 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 -6.56 -0.4
vertex -9 -6.56 -0.4
vertex -9 -6.56 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 -6.56 -0.4
vertex -9 -6.56 0
vertex -8 -6.56 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 -6.56 -0.4
vertex -9 -12 -0.4
vertex -9 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 -6.56 -0.4
vertex -9 -12 0
vertex -9 -6.56 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -12 -0.4
vertex -8 -6.56 -0.4
vertex -8 -6.56 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -12 -0.4
vertex -8 -6.56 0
vertex -8 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -2.27 -0.4
vertex -8 12 -0.4
vertex -7 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -2.27 -0.4
vertex -7 12 -0.4
vertex -7 -2.27 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -2.27 0
vertex -7 -2.27 0
vertex -7 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -2.27 0
vertex -7 12 0
vertex -8 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -2.27 -0.4
vertex -7 -2.27 -0.4
vertex -7 -2.27 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -2.27 -0.4
vertex -7 -2.27 0
vertex -8 -2.27 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 12 -0.4
vertex -8 12 -0.4
vertex -8 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 12 -0.4
vertex -8 12 0
vertex -7 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 12 -0.4
vertex -8 -2.27 -0.4
vertex -8 -2.27 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 12 -0.4
vertex -8 -2.27 0
vertex -8 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -2.27 -0.4
vertex -7 12 -0.4
vertex -7 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -2.27 -0.4
vertex -7 12 0
vertex -7 -2.27 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -12 -0.4
vertex -8 -7.07 -0.4
vertex -7 -7.07 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -12 -0.4
vertex -7 -7.07 -0.4
vertex -7 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -12 0
vertex -7 -12 0
vertex -7 -7.07 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -12 0
vertex -7 -7.07 0
vertex -8 -7.07 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -12 -0.4
vertex -7 -12 -0.4
vertex -7 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -12 -0.4
vertex -7 -12 0
vertex -8 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 -7.07 -0.4
vertex -8 -7.07 -0.4
vertex -8 -7.07 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 -7.07 -0.4
vertex -8 -7.07 0
vertex -7 -7.07 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -7.07 -0.4
vertex -8 -12 -0.4
vertex -8 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -7.07 -0.4
vertex -8 -12 0
vertex -8 -7.07 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -12 -0.4
vertex -7 -7.07 -0.4
vertex -7 -7.07 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -12 -0.4
vertex -7 -7.07 0
vertex -7 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -2.84 -0.4
vertex -7 12 -0.4
vertex -6 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -2.84 -0.4
vertex -6 12 -0.4
vertex -6 -2.84 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -2.84 0
vertex -6 -2.84 0
vertex -6 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -2.84 0
vertex -6 12 0
vertex -7 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -2.84 -0.4
vertex -6 -2.84 -0.4
vertex -6 -2.84 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -2.84 -0.4
vertex -6 -2.84 0
vertex -7 -2.84 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 12 -0.4
vertex -7 12 -0.4
vertex -7 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 12 -0.4
vertex -7 12 0
vertex -6 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 12 -0.4
vertex -7 -2.84 -0.4
vertex -7 -2.84 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 12 -0.4
vertex -7 -2.84 0
vertex -7 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -2.84 -0.4
vertex -6 12 -0.4
vertex -6 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -2.84 -0.4
vertex -6 12 0
vertex -6 -2.84 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -12 -0.4
vertex -7 -7.64 -0.4
vertex -6 -7.64 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -12 -0.4
vertex -6 -7.64 -0.4
vertex -6 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -12 0
vertex -6 -12 0
vertex -6 -7.64 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -12 0
vertex -6 -7.64 0
vertex -7 -7.64 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -12 -0.4
vertex -6 -12 -0.4
vertex -6 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -12 -0.4
vertex -6 -12 0
vertex -7 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 -7.64 -0.4
vertex -7 -7.64 -0.4
vertex -7 -7.64 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 -7.64 -0.4
vertex -7 -7.64 0
vertex -6 -7.64 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 -7.64 -0.4
vertex -7 -12 -0.4
vertex -7 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 -7.64 -0.4
vertex -7 -12 0
vertex -7 -7.64 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -12 -0.4
vertex -6 -7.64 -0.4
vertex -6 -7.64 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -12 -0.4
vertex -6 -7.64 0
vertex -6 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -3.47 -0.4
vertex -6 12 -0.4
vertex -5 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -3.47 -0.4
vertex -5 12 -0.4
vertex -5 -3.47 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -3.47 0
vertex -5 -3.47 0
vertex -5 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -3.47 0
vertex -5 12 0
vertex -6 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -3.47 -0.4
vertex -5 -3.47 -0.4
vertex -5 -3.47 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -3.47 -0.4
vertex -5 -3.47 0
vertex -6 -3.47 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 12 -0.4
vertex -6 12 -0.4
vertex -6 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 12 -0.4
vertex -6 12 0
vertex -5 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 12 -0.4
vertex -6 -3.47 -0.4
vertex -6 -3.47 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 12 -0.4
vertex -6 -3.47 0
vertex -6 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -3.47 -0.4
vertex -5 12 -0.4
vertex -5 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -3.47 -0.4
vertex -5 12 0
vertex -5 -3.47 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -12 -0.4
vertex -6 -8.27 -0.4
vertex -5 -8.27 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -12 -0.4
vertex -5 -8.27 -0.4
vertex -5 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -12 0
vertex -5 -12 0
vertex -5 -8.27 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -12 0
vertex -5 -8.27 0
vertex -6 -8.27 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -12 -0.4
vertex -5 -12 -0.4
vertex -5 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -12 -0.4
vertex -5 -12 0
vertex -6 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 -8.27 -0.4
vertex -6 -8.27 -0.4
vertex -6 -8.27 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 -8.27 -0.4
vertex -6 -8.27 0
vertex -5 -8.27 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 -8.27 -0.4
vertex -6 -12 -0.4
vertex -6 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 -8.27 -0.4
vertex -6 -12 0
vertex -6 -8.27 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -12 -0.4
vertex -5 -8.27 -0.4
vertex -5 -8.27 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -12 -0.4
vertex -5 -8.27 0
vertex -5 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -4.15 -0.4
vertex -5 12 -0.4
vertex -4 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -4.15 -0.4
vertex -4 12 -0.4
vertex -4 -4.15 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -4.15 0
vertex -4 -4.15 0
vertex -4 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -4.15 0
vertex -4 12 0
vertex -5 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -4.15 -0.4
vertex -4 -4.15 -0.4
vertex -4 -4.15 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -4.15 -0.4
vertex -4 -4.15 0
vertex -5 -4.15 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 12 -0.4
vertex -5 12 -0.4
vertex -5 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 12 -0.4
vertex -5 12 0
vertex -4 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 12 -0.4
vertex -5 -4.15 -0.4
vertex -5 -4.15 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 12 -0.4
vertex -5 -4.15 0
vertex -5 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -4.15 -0.4
vertex -4 12 -0.4
vertex -4 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -4.15 -0.4
vertex -4 12 0
vertex -4 -4.15 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -12 -0.4
vertex -5 -8.95 -0.4
vertex -4 -8.95 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -12 -0.4
vertex -4 -8.95 -0.4
vertex -4 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -12 0
vertex -4 -12 0
vertex -4 -8.95 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -12 0
vertex -4 -8.95 0
vertex -5 -8.95 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -12 -0.4
vertex -4 -12 -0.4
vertex -4 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -12 -0.4
vertex -4 -12 0
vertex -5 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 -8.95 -0.4
vertex -5 -8.95 -0.4
vertex -5 -8.95 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 -8.95 -0.4
vertex -5 -8.95 0
vertex -4 -8.95 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 -8.95 -0.4
vertex -5 -12 -0.4
vertex -5 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 -8.95 -0.4
vertex -5 -12 0
vertex -5 -8.95 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -12 -0.4
vertex -4 -8.95 -0.4
vertex -4 -8.95 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -12 -0.4
vertex -4 -8.95 0
vertex -4 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -4.87 -0.4
vertex -4 12 -0.4
vertex -3 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -4.87 -0.4
vertex -3 12 -0.4
vertex -3 -4.87 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -4.87 0
vertex -3 -4.87 0
vertex -3 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -4.87 0
vertex -3 12 0
vertex -4 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -4.87 -0.4
vertex -3 -4.87 -0.4
vertex -3 -4.87 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -4.87 -0.4
vertex -3 -4.87 0
vertex -4 -4.87 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 12 -0.4
vertex -4 12 -0.4
vertex -4 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 12 -0.4
vertex -4 12 0
vertex -3 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 12 -0.4
vertex -4 -4.87 -0.4
vertex -4 -4.87 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 12 -0.4
vertex -4 -4.87 0
vertex -4 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -4.87 -0.4
vertex -3 12 -0.4
vertex -3 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -4.87 -0.4
vertex -3 12 0
vertex -3 -4.87 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -12 -0.4
vertex -4 -9.67 -0.4
vertex -3 -9.67 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -12 -0.4
vertex -3 -9.67 -0.4
vertex -3 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -12 0
vertex -3 -12 0
vertex -3 -9.67 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -12 0
vertex -3 -9.67 0
vertex -4 -9.67 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -12 -0.4
vertex -3 -12 -0.4
vertex -3 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -12 -0.4
vertex -3 -12 0
vertex -4 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 -9.67 -0.4
vertex -4 -9.67 -0.4
vertex -4 -9.67 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 -9.67 -0.4
vertex -4 -9.67 0
vertex -3 -9.67 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 -9.67 -0.4
vertex -4 -12 -0.4
vertex -4 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 -9.67 -0.4
vertex -4 -12 0
vertex -4 -9.67 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -12 -0.4
vertex -3 -9.67 -0.4
vertex -3 -9.67 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -12 -0.4
vertex -3 -9.67 0
vertex -3 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -5.63 -0.4
vertex -3 12 -0.4
vertex -2 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -5.63 -0.4
vertex -2 12 -0.4
vertex -2 -5.63 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -5.63 0
vertex -2 -5.63 0
vertex -2 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -5.63 0
vertex -2 12 0
vertex -3 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -5.63 -0.4
vertex -2 -5.63 -0.4
vertex -2 -5.63 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -5.63 -0.4
vertex -2 -5.63 0
vertex -3 -5.63 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 12 -0.4
vertex -3 12 -0.4
vertex -3 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 12 -0.4
vertex -3 12 0
vertex -2 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 12 -0.4
vertex -3 -5.63 -0.4
vertex -3 -5.63 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 12 -0.4
vertex -3 -5.63 0
vertex -3 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -5.63 -0.4
vertex -2 12 -0.4
vertex -2 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -5.63 -0.4
vertex -2 12 0
vertex -2 -5.63 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -12 -0.4
vertex -3 -10.43 -0.4
vertex -2 -10.43 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -12 -0.4
vertex -2 -10.43 -0.4
vertex -2 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -12 0
vertex -2 -12 0
vertex -2 -10.43 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -12 0
vertex -2 -10.43 0
vertex -3 -10.43 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -12 -0.4
vertex -2 -12 -0.4
vertex -2 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -12 -0.4
vertex -2 -12 0
vertex -3 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 -10.43 -0.4
vertex -3 -10.43 -0.4
vertex -3 -10.43 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 -10.43 -0.4
vertex -3 -10.43 0
vertex -2 -10.43 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 -10.43 -0.4
vertex -3 -12 -0.4
vertex -3 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 -10.43 -0.4
vertex -3 -12 0
vertex -3 -10.43 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -12 -0.4
vertex -2 -10.43 -0.4
vertex -2 -10.43 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -12 -0.4
vertex -2 -10.43 0
vertex -2 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -6.41 -0.4
vertex -2 12 -0.4
vertex -1 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -6.41 -0.4
vertex -1 12 -0.4
vertex -1 -6.41 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -6.41 0
vertex -1 -6.41 0
vertex -1 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -6.41 0
vertex -1 12 0
vertex -2 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -6.41 -0.4
vertex -1 -6.41 -0.4
vertex -1 -6.41 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -6.41 -0.4
vertex -1 -6.41 0
vertex -2 -6.41 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1 12 -0.4
vertex -2 12 -0.4
vertex -2 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1 12 -0.4
vertex -2 12 0
vertex -1 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 12 -0.4
vertex -2 -6.41 -0.4
vertex -2 -6.41 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 12 -0.4
vertex -2 -6.41 0
vertex -2 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -6.41 -0.4
vertex -1 12 -0.4
vertex -1 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -6.41 -0.4
vertex -1 12 0
vertex -1 -6.41 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -12 -0.4
vertex -2 -11.21 -0.4
vertex -1 -11.21 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -12 -0.4
vertex -1 -11.21 -0.4
vertex -1 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -12 0
vertex -1 -12 0
vertex -1 -11.21 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -12 0
vertex -1 -11.21 0
vertex -2 -11.21 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -12 -0.4
vertex -1 -12 -0.4
vertex -1 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -12 -0.4
vertex -1 -12 0
vertex -2 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1 -11.21 -0.4
vertex -2 -11.21 -0.4
vertex -2 -11.21 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1 -11.21 -0.4
vertex -2 -11.21 0
vertex -1 -11.21 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 -11.21 -0.4
vertex -2 -12 -0.4
vertex -2 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 -11.21 -0.4
vertex -2 -12 0
vertex -2 -11.21 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -12 -0.4
vertex -1 -11.21 -0.4
vertex -1 -11.21 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -12 -0.4
vertex -1 -11.21 0
vertex -1 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1 -7.2 -0.4
vertex -1 12 -0.4
vertex 0 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1 -7.2 -0.4
vertex 0 12 -0.4
vertex 0 -7.2 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1 -7.2 0
vertex 0 -7.2 0
vertex 0 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1 -7.2 0
vertex 0 12 0
vertex -1 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1 -7.2 -0.4
vertex 0 -7.2 -0.4
vertex 0 -7.2 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1 -7.2 -0.4
vertex 0 -7.2 0
vertex -1 -7.2 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 12 -0.4
vertex -1 12 -0.4
vertex -1 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 12 -0.4
vertex -1 12 0
vertex 0 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1 12 -0.4
vertex -1 -7.2 -0.4
vertex -1 -7.2 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1 12 -0.4
vertex -1 -7.2 0
vertex -1 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 0 -7.2 -0.4
vertex 0 12 -0.4
vertex 0 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 0 -7.2 -0.4
vertex 0 12 0
vertex 0 -7.2 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -8 -0.4
vertex 0 12 -0.4
vertex 1 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -8 -0.4
vertex 1 12 -0.4
vertex 1 -8 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -8 0
vertex 1 -8 0
vertex 1 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -8 0
vertex 1 12 0
vertex 0 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -8 -0.4
vertex 1 -8 -0.4
vertex 1 -8 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -8 -0.4
vertex 1 -8 0
vertex 0 -8 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 12 -0.4
vertex 0 12 -0.4
vertex 0 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 12 -0.4
vertex 0 12 0
vertex 1 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 12 -0.4
vertex 0 -8 -0.4
vertex 0 -8 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 12 -0.4
vertex 0 -8 0
vertex 0 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 -8 -0.4
vertex 1 12 -0.4
vertex 1 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 -8 -0.4
vertex 1 12 0
vertex 1 -8 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 -8.79 -0.4
vertex 1 12 -0.4
vertex 2 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 -8.79 -0.4
vertex 2 12 -0.4
vertex 2 -8.79 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -8.79 0
vertex 2 -8.79 0
vertex 2 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -8.79 0
vertex 2 12 0
vertex 1 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -8.79 -0.4
vertex 2 -8.79 -0.4
vertex 2 -8.79 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -8.79 -0.4
vertex 2 -8.79 0
vertex 1 -8.79 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 12 -0.4
vertex 1 12 -0.4
vertex 1 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 12 -0.4
vertex 1 12 0
vertex 2 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 12 -0.4
vertex 1 -8.79 -0.4
vertex 1 -8.79 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 12 -0.4
vertex 1 -8.79 0
vertex 1 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -8.79 -0.4
vertex 2 12 -0.4
vertex 2 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -8.79 -0.4
vertex 2 12 0
vertex 2 -8.79 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -9.57 -0.4
vertex 2 12 -0.4
vertex 3 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -9.57 -0.4
vertex 3 12 -0.4
vertex 3 -9.57 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -9.57 0
vertex 3 -9.57 0
vertex 3 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -9.57 0
vertex 3 12 0
vertex 2 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -9.57 -0.4
vertex 3 -9.57 -0.4
vertex 3 -9.57 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -9.57 -0.4
vertex 3 -9.57 0
vertex 2 -9.57 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 12 -0.4
vertex 2 12 -0.4
vertex 2 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 12 -0.4
vertex 2 12 0
vertex 3 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 12 -0.4
vertex 2 -9.57 -0.4
vertex 2 -9.57 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 12 -0.4
vertex 2 -9.57 0
vertex 2 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 -9.57 -0.4
vertex 3 12 -0.4
vertex 3 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 -9.57 -0.4
vertex 3 12 0
vertex 3 -9.57 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 -10.33 -0.4
vertex 3 12 -0.4
vertex 4 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 -10.33 -0.4
vertex 4 12 -0.4
vertex 4 -10.33 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 -10.33 0
vertex 4 -10.33 0
vertex 4 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 -10.33 0
vertex 4 12 0
vertex 3 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 -10.33 -0.4
vertex 4 -10.33 -0.4
vertex 4 -10.33 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 -10.33 -0.4
vertex 4 -10.33 0
vertex 3 -10.33 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 12 -0.4
vertex 3 12 -0.4
vertex 3 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 12 -0.4
vertex 3 12 0
vertex 4 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 12 -0.4
vertex 3 -10.33 -0.4
vertex 3 -10.33 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 12 -0.4
vertex 3 -10.33 0
vertex 3 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 -10.33 -0.4
vertex 4 12 -0.4
vertex 4 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 -10.33 -0.4
vertex 4 12 0
vertex 4 -10.33 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 -11.05 -0.4
vertex 4 12 -0.4
vertex 5 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 -11.05 -0.4
vertex 5 12 -0.4
vertex 5 -11.05 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 -11.05 0
vertex 5 -11.05 0
vertex 5 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 -11.05 0
vertex 5 12 0
vertex 4 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 -11.05 -0.4
vertex 5 -11.05 -0.4
vertex 5 -11.05 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 -11.05 -0.4
vertex 5 -11.05 0
vertex 4 -11.05 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 12 -0.4
vertex 4 12 -0.4
vertex 4 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 12 -0.4
vertex 4 12 0
vertex 5 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 12 -0.4
vertex 4 -11.05 -0.4
vertex 4 -11.05 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 12 -0.4
vertex 4 -11.05 0
vertex 4 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 -11.05 -0.4
vertex 5 12 -0.4
vertex 5 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 -11.05 -0.4
vertex 5 12 0
vertex 5 -11.05 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 -11.73 -0.4
vertex 5 12 -0.4
vertex 6 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 -11.73 -0.4
vertex 6 12 -0.4
vertex 6 -11.73 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 -11.73 0
vertex 6 -11.73 0
vertex 6 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 -11.73 0
vertex 6 12 0
vertex 5 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 -11.73 -0.4
vertex 6 -11.73 -0.4
vertex 6 -11.73 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 -11.73 -0.4
vertex 6 -11.73 0
vertex 5 -11.73 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 12 -0.4
vertex 5 12 -0.4
vertex 5 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 12 -0.4
vertex 5 12 0
vertex 6 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 12 -0.4
vertex 5 -11.73 -0.4
vertex 5 -11.73 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 12 -0.4
vertex 5 -11.73 0
vertex 5 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 -11.73 -0.4
vertex 6 12 -0.4
vertex 6 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 -11.73 -0.4
vertex 6 12 0
vertex 6 -11.73 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -12 -0.4
vertex 6 12 -0.4
vertex 7 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -12 -0.4
vertex 7 12 -0.4
vertex 7 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -12 0
vertex 7 -12 0
vertex 7 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -12 0
vertex 7 12 0
vertex 6 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 -12 -0.4
vertex 7 -12 -0.4
vertex 7 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 -12 -0.4
vertex 7 -12 0
vertex 6 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 12 -0.4
vertex 6 12 -0.4
vertex 6 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 12 -0.4
vertex 6 12 0
vertex 7 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 12 -0.4
vertex 6 -12 -0.4
vertex 6 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 12 -0.4
vertex 6 -12 0
vertex 6 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 -12 -0.4
vertex 7 12 -0.4
vertex 7 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 -12 -0.4
vertex 7 12 0
vertex 7 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 -12 -0.4
vertex 7 12 -0.4
vertex 8 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 -12 -0.4
vertex 8 12 -0.4
vertex 8 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 -12 0
vertex 8 -12 0
vertex 8 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 -12 0
vertex 8 12 0
vertex 7 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 -12 -0.4
vertex 8 -12 -0.4
vertex 8 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 -12 -0.4
vertex 8 -12 0
vertex 7 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 12 -0.4
vertex 7 12 -0.4
vertex 7 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 12 -0.4
vertex 7 12 0
vertex 8 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 12 -0.4
vertex 7 -12 -0.4
vertex 7 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 12 -0.4
vertex 7 -12 0
vertex 7 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 -12 -0.4
vertex 8 12 -0.4
vertex 8 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 -12 -0.4
vertex 8 12 0
vertex 8 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 -12 -0.4
vertex 8 12 -0.4
vertex 9 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 -12 -0.4
vertex 9 12 -0.4
vertex 9 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -12 0
vertex 9 -12 0
vertex 9 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -12 0
vertex 9 12 0
vertex 8 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -12 -0.4
vertex 9 -12 -0.4
vertex 9 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -12 -0.4
vertex 9 -12 0
vertex 8 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 12 -0.4
vertex 8 12 -0.4
vertex 8 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 12 -0.4
vertex 8 12 0
vertex 9 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 12 -0.4
vertex 8 -12 -0.4
vertex 8 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 12 -0.4
vertex 8 -12 0
vertex 8 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 -12 -0.4
vertex 9 12 -0.4
vertex 9 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 -12 -0.4
vertex 9 12 0
vertex 9 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 -12 -0.4
vertex 9 12 -0.4
vertex 10 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 -12 -0.4
vertex 10 12 -0.4
vertex 10 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 -12 0
vertex 10 -12 0
vertex 10 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 -12 0
vertex 10 12 0
vertex 9 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 -12 -0.4
vertex 10 -12 -0.4
vertex 10 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 -12 -0.4
vertex 10 -12 0
vertex 9 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 12 -0.4
vertex 9 12 -0.4
vertex 9 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 12 -0.4
vertex 9 12 0
vertex 10 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 12 -0.4
vertex 9 -12 -0.4
vertex 9 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 12 -0.4
vertex 9 -12 0
vertex 9 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 -12 -0.4
vertex 10 12 -0.4
vertex 10 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 -12 -0.4
vertex 10 12 0
vertex 10 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -12 -0.4
vertex 10 12 -0.4
vertex 11 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -12 -0.4
vertex 11 12 -0.4
vertex 11 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -12 0
vertex 11 -12 0
vertex 11 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -12 0
vertex 11 12 0
vertex 10 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 -12 -0.4
vertex 11 -12 -0.4
vertex 11 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 -12 -0.4
vertex 11 -12 0
vertex 10 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 12 -0.4
vertex 10 12 -0.4
vertex 10 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 12 -0.4
vertex 10 12 0
vertex 11 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 12 -0.4
vertex 10 -12 -0.4
vertex 10 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 12 -0.4
vertex 10 -12 0
vertex 10 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 -12 -0.4
vertex 11 12 -0.4
vertex 11 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 -12 -0.4
vertex 11 12 0
vertex 11 -12 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 -12 -0.4
vertex 11 12 -0.4
vertex 12 12 -0.4
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 -12 -0.4
vertex 12 12 -0.4
vertex 12 -12 -0.4
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 -12 0
vertex 12 -12 0
vertex 12 12 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 -12 0
vertex 12 12 0
vertex 11 12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 -12 -0.4
vertex 12 -12 -0.4
vertex 12 -12 0
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 -12 -0.4
vertex 12 -12 0
vertex 11 -12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12 12 -0.4
vertex 11 12 -0.4
vertex 11 12 0
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 12 12 -0.4
vertex 11 12 0
vertex 12 12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 12 -0.4
vertex 11 -12 -0.4
vertex 11 -12 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 12 -0.4
vertex 11 -12 0
vertex 11 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12 -12 -0.4
vertex 12 12 -0.4
vertex 12 12 0
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12 -12 -0.4
vertex 12 12 0
vertex 12 -12 0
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

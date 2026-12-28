# CivicPulse AI

A hackathon project exploring how a city could take in problem reports, judge how urgent they are and show what happens to them.

**[Open the live site](https://forstudyuse01.github.io/CivicPulse-AI/)** · **[Watch the walkthrough (76 s)](https://forstudyuse01.github.io/CivicPulse-AI/demo.mp4)** · **[MIT license](LICENSE)**

[![Short clip of the landing page, with a 3D city behind the headline. Select it to open the live site.](docs/walkthrough.gif)](https://forstudyuse01.github.io/CivicPulse-AI/)

This repository is a static website with a working front-end demo. It has no backend and no AI model. Reports are saved in your own browser, and the classification comes from keyword rules that show which words they matched.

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

## The city in 3D

This is the city from the landing page, built from the same layout code. Drag to rotate it, scroll to zoom and right-drag to move.

```stl
solid civicpulse
facet normal 0 -1 0
outer loop
vertex -11.3 0 -2.1
vertex -11.3 0 -3.3
vertex -10.1 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 0 -2.1
vertex -10.1 0 -3.3
vertex -10.1 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11.3 0.93 -2.1
vertex -10.1 0.93 -2.1
vertex -10.1 0.93 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11.3 0.93 -2.1
vertex -10.1 0.93 -3.3
vertex -11.3 0.93 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0 -2.1
vertex -10.1 0 -2.1
vertex -10.1 0.93 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0 -2.1
vertex -10.1 0.93 -2.1
vertex -11.3 0.93 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10.1 0 -3.3
vertex -11.3 0 -3.3
vertex -11.3 0.93 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10.1 0 -3.3
vertex -11.3 0.93 -3.3
vertex -10.1 0.93 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 0 -3.3
vertex -11.3 0 -2.1
vertex -11.3 0.93 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 0 -3.3
vertex -11.3 0.93 -2.1
vertex -11.3 0.93 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 0 -2.1
vertex -10.1 0 -3.3
vertex -10.1 0.93 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 0 -2.1
vertex -10.1 0.93 -3.3
vertex -10.1 0.93 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 0 -2.1
vertex -9.9 0 -3.3
vertex -8.7 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 0 -2.1
vertex -8.7 0 -3.3
vertex -8.7 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9.9 1.34 -2.1
vertex -8.7 1.34 -2.1
vertex -8.7 1.34 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9.9 1.34 -2.1
vertex -8.7 1.34 -3.3
vertex -9.9 1.34 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 0 -2.1
vertex -8.7 0 -2.1
vertex -8.7 1.34 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 0 -2.1
vertex -8.7 1.34 -2.1
vertex -9.9 1.34 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8.7 0 -3.3
vertex -9.9 0 -3.3
vertex -9.9 1.34 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8.7 0 -3.3
vertex -9.9 1.34 -3.3
vertex -8.7 1.34 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 0 -3.3
vertex -9.9 0 -2.1
vertex -9.9 1.34 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 0 -3.3
vertex -9.9 1.34 -2.1
vertex -9.9 1.34 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0 -2.1
vertex -8.7 0 -3.3
vertex -8.7 1.34 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0 -2.1
vertex -8.7 1.34 -3.3
vertex -8.7 1.34 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 0 -0.7
vertex -11.3 0 -1.9
vertex -10.1 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 0 -0.7
vertex -10.1 0 -1.9
vertex -10.1 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11.3 0.91 -0.7
vertex -10.1 0.91 -0.7
vertex -10.1 0.91 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11.3 0.91 -0.7
vertex -10.1 0.91 -1.9
vertex -11.3 0.91 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0 -0.7
vertex -10.1 0 -0.7
vertex -10.1 0.91 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0 -0.7
vertex -10.1 0.91 -0.7
vertex -11.3 0.91 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10.1 0 -1.9
vertex -11.3 0 -1.9
vertex -11.3 0.91 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10.1 0 -1.9
vertex -11.3 0.91 -1.9
vertex -10.1 0.91 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 0 -1.9
vertex -11.3 0 -0.7
vertex -11.3 0.91 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 0 -1.9
vertex -11.3 0.91 -0.7
vertex -11.3 0.91 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 0 -0.7
vertex -10.1 0 -1.9
vertex -10.1 0.91 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10.1 0 -0.7
vertex -10.1 0.91 -1.9
vertex -10.1 0.91 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 0 -0.7
vertex -9.9 0 -1.9
vertex -8.7 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9.9 0 -0.7
vertex -8.7 0 -1.9
vertex -8.7 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9.9 0.66 -0.7
vertex -8.7 0.66 -0.7
vertex -8.7 0.66 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9.9 0.66 -0.7
vertex -8.7 0.66 -1.9
vertex -9.9 0.66 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 0 -0.7
vertex -8.7 0 -0.7
vertex -8.7 0.66 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9.9 0 -0.7
vertex -8.7 0.66 -0.7
vertex -9.9 0.66 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8.7 0 -1.9
vertex -9.9 0 -1.9
vertex -9.9 0.66 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8.7 0 -1.9
vertex -9.9 0.66 -1.9
vertex -8.7 0.66 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 0 -1.9
vertex -9.9 0 -0.7
vertex -9.9 0.66 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9.9 0 -1.9
vertex -9.9 0.66 -0.7
vertex -9.9 0.66 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0 -0.7
vertex -8.7 0 -1.9
vertex -8.7 0.66 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0 -0.7
vertex -8.7 0.66 -1.9
vertex -8.7 0.66 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 0 11.3
vertex -11.3 0 8.7
vertex -8.7 0 8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11.3 0 11.3
vertex -8.7 0 8.7
vertex -8.7 0 11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11.3 1.88 11.3
vertex -8.7 1.88 11.3
vertex -8.7 1.88 8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11.3 1.88 11.3
vertex -8.7 1.88 8.7
vertex -11.3 1.88 8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0 11.3
vertex -8.7 0 11.3
vertex -8.7 1.88 11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11.3 0 11.3
vertex -8.7 1.88 11.3
vertex -11.3 1.88 11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8.7 0 8.7
vertex -11.3 0 8.7
vertex -11.3 1.88 8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8.7 0 8.7
vertex -11.3 1.88 8.7
vertex -8.7 1.88 8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 0 8.7
vertex -11.3 0 11.3
vertex -11.3 1.88 11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11.3 0 8.7
vertex -11.3 1.88 11.3
vertex -11.3 1.88 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0 11.3
vertex -8.7 0 8.7
vertex -8.7 1.88 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8.7 0 11.3
vertex -8.7 1.88 8.7
vertex -8.7 1.88 11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -8.7
vertex -7.3 0 -11.3
vertex -4.7 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -8.7
vertex -4.7 0 -11.3
vertex -4.7 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.47 -8.7
vertex -4.7 0.47 -8.7
vertex -4.7 0.47 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.47 -8.7
vertex -4.7 0.47 -11.3
vertex -7.3 0.47 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -8.7
vertex -4.7 0 -8.7
vertex -4.7 0.47 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -8.7
vertex -4.7 0.47 -8.7
vertex -7.3 0.47 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -11.3
vertex -7.3 0 -11.3
vertex -7.3 0.47 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -11.3
vertex -7.3 0.47 -11.3
vertex -4.7 0.47 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -11.3
vertex -7.3 0 -8.7
vertex -7.3 0.47 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -11.3
vertex -7.3 0.47 -8.7
vertex -7.3 0.47 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -8.7
vertex -4.7 0 -11.3
vertex -4.7 0.47 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -8.7
vertex -4.7 0.47 -11.3
vertex -4.7 0.47 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -4.7
vertex -7.3 0 -7.3
vertex -4.7 0 -7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -4.7
vertex -4.7 0 -7.3
vertex -4.7 0 -4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 2.43 -4.7
vertex -4.7 2.43 -4.7
vertex -4.7 2.43 -7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 2.43 -4.7
vertex -4.7 2.43 -7.3
vertex -7.3 2.43 -7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -4.7
vertex -4.7 0 -4.7
vertex -4.7 2.43 -4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -4.7
vertex -4.7 2.43 -4.7
vertex -7.3 2.43 -4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -7.3
vertex -7.3 0 -7.3
vertex -7.3 2.43 -7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -7.3
vertex -7.3 2.43 -7.3
vertex -4.7 2.43 -7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -7.3
vertex -7.3 0 -4.7
vertex -7.3 2.43 -4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -7.3
vertex -7.3 2.43 -4.7
vertex -7.3 2.43 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -4.7
vertex -4.7 0 -7.3
vertex -4.7 2.43 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -4.7
vertex -4.7 2.43 -7.3
vertex -4.7 2.43 -4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -2.1
vertex -7.3 0 -3.3
vertex -6.1 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -2.1
vertex -6.1 0 -3.3
vertex -6.1 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 3.79 -2.1
vertex -6.1 3.79 -2.1
vertex -6.1 3.79 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 3.79 -2.1
vertex -6.1 3.79 -3.3
vertex -7.3 3.79 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -2.1
vertex -6.1 0 -2.1
vertex -6.1 3.79 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -2.1
vertex -6.1 3.79 -2.1
vertex -7.3 3.79 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 -3.3
vertex -7.3 0 -3.3
vertex -7.3 3.79 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 -3.3
vertex -7.3 3.79 -3.3
vertex -6.1 3.79 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -3.3
vertex -7.3 0 -2.1
vertex -7.3 3.79 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -3.3
vertex -7.3 3.79 -2.1
vertex -7.3 3.79 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 -2.1
vertex -6.1 0 -3.3
vertex -6.1 3.79 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 -2.1
vertex -6.1 3.79 -3.3
vertex -6.1 3.79 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 -2.1
vertex -5.9 0 -3.3
vertex -4.7 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 -2.1
vertex -4.7 0 -3.3
vertex -4.7 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 1.3 -2.1
vertex -4.7 1.3 -2.1
vertex -4.7 1.3 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 1.3 -2.1
vertex -4.7 1.3 -3.3
vertex -5.9 1.3 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 -2.1
vertex -4.7 0 -2.1
vertex -4.7 1.3 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 -2.1
vertex -4.7 1.3 -2.1
vertex -5.9 1.3 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -3.3
vertex -5.9 0 -3.3
vertex -5.9 1.3 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -3.3
vertex -5.9 1.3 -3.3
vertex -4.7 1.3 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 -3.3
vertex -5.9 0 -2.1
vertex -5.9 1.3 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 -3.3
vertex -5.9 1.3 -2.1
vertex -5.9 1.3 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -2.1
vertex -4.7 0 -3.3
vertex -4.7 1.3 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -2.1
vertex -4.7 1.3 -3.3
vertex -4.7 1.3 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -0.7
vertex -7.3 0 -1.9
vertex -6.1 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 -0.7
vertex -6.1 0 -1.9
vertex -6.1 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.57 -0.7
vertex -6.1 0.57 -0.7
vertex -6.1 0.57 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.57 -0.7
vertex -6.1 0.57 -1.9
vertex -7.3 0.57 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -0.7
vertex -6.1 0 -0.7
vertex -6.1 0.57 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 -0.7
vertex -6.1 0.57 -0.7
vertex -7.3 0.57 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 -1.9
vertex -7.3 0 -1.9
vertex -7.3 0.57 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 -1.9
vertex -7.3 0.57 -1.9
vertex -6.1 0.57 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -1.9
vertex -7.3 0 -0.7
vertex -7.3 0.57 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 -1.9
vertex -7.3 0.57 -0.7
vertex -7.3 0.57 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 -0.7
vertex -6.1 0 -1.9
vertex -6.1 0.57 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 -0.7
vertex -6.1 0.57 -1.9
vertex -6.1 0.57 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 -0.7
vertex -5.9 0 -1.9
vertex -4.7 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 -0.7
vertex -4.7 0 -1.9
vertex -4.7 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 1.64 -0.7
vertex -4.7 1.64 -0.7
vertex -4.7 1.64 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 1.64 -0.7
vertex -4.7 1.64 -1.9
vertex -5.9 1.64 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 -0.7
vertex -4.7 0 -0.7
vertex -4.7 1.64 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 -0.7
vertex -4.7 1.64 -0.7
vertex -5.9 1.64 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -1.9
vertex -5.9 0 -1.9
vertex -5.9 1.64 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 -1.9
vertex -5.9 1.64 -1.9
vertex -4.7 1.64 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 -1.9
vertex -5.9 0 -0.7
vertex -5.9 1.64 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 -1.9
vertex -5.9 1.64 -0.7
vertex -5.9 1.64 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -0.7
vertex -4.7 0 -1.9
vertex -4.7 1.64 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 -0.7
vertex -4.7 1.64 -1.9
vertex -4.7 1.64 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 9.9
vertex -7.3 0 8.7
vertex -6.1 0 8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 9.9
vertex -6.1 0 8.7
vertex -6.1 0 9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.63 9.9
vertex -6.1 0.63 9.9
vertex -6.1 0.63 8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.63 9.9
vertex -6.1 0.63 8.7
vertex -7.3 0.63 8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 9.9
vertex -6.1 0 9.9
vertex -6.1 0.63 9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 9.9
vertex -6.1 0.63 9.9
vertex -7.3 0.63 9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 8.7
vertex -7.3 0 8.7
vertex -7.3 0.63 8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 8.7
vertex -7.3 0.63 8.7
vertex -6.1 0.63 8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 8.7
vertex -7.3 0 9.9
vertex -7.3 0.63 9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 8.7
vertex -7.3 0.63 9.9
vertex -7.3 0.63 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 9.9
vertex -6.1 0 8.7
vertex -6.1 0.63 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 9.9
vertex -6.1 0.63 8.7
vertex -6.1 0.63 9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 9.9
vertex -5.9 0 8.7
vertex -4.7 0 8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 9.9
vertex -4.7 0 8.7
vertex -4.7 0 9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 0.64 9.9
vertex -4.7 0.64 9.9
vertex -4.7 0.64 8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 0.64 9.9
vertex -4.7 0.64 8.7
vertex -5.9 0.64 8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 9.9
vertex -4.7 0 9.9
vertex -4.7 0.64 9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 9.9
vertex -4.7 0.64 9.9
vertex -5.9 0.64 9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 8.7
vertex -5.9 0 8.7
vertex -5.9 0.64 8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 8.7
vertex -5.9 0.64 8.7
vertex -4.7 0.64 8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 8.7
vertex -5.9 0 9.9
vertex -5.9 0.64 9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 8.7
vertex -5.9 0.64 9.9
vertex -5.9 0.64 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 9.9
vertex -4.7 0 8.7
vertex -4.7 0.64 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 9.9
vertex -4.7 0.64 8.7
vertex -4.7 0.64 9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 11.3
vertex -7.3 0 10.1
vertex -6.1 0 10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7.3 0 11.3
vertex -6.1 0 10.1
vertex -6.1 0 11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.59 11.3
vertex -6.1 0.59 11.3
vertex -6.1 0.59 10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7.3 0.59 11.3
vertex -6.1 0.59 10.1
vertex -7.3 0.59 10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 11.3
vertex -6.1 0 11.3
vertex -6.1 0.59 11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7.3 0 11.3
vertex -6.1 0.59 11.3
vertex -7.3 0.59 11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 10.1
vertex -7.3 0 10.1
vertex -7.3 0.59 10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6.1 0 10.1
vertex -7.3 0.59 10.1
vertex -6.1 0.59 10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 10.1
vertex -7.3 0 11.3
vertex -7.3 0.59 11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7.3 0 10.1
vertex -7.3 0.59 11.3
vertex -7.3 0.59 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 11.3
vertex -6.1 0 10.1
vertex -6.1 0.59 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6.1 0 11.3
vertex -6.1 0.59 10.1
vertex -6.1 0.59 11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 11.3
vertex -5.9 0 10.1
vertex -4.7 0 10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5.9 0 11.3
vertex -4.7 0 10.1
vertex -4.7 0 11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 0.55 11.3
vertex -4.7 0.55 11.3
vertex -4.7 0.55 10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5.9 0.55 11.3
vertex -4.7 0.55 10.1
vertex -5.9 0.55 10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 11.3
vertex -4.7 0 11.3
vertex -4.7 0.55 11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5.9 0 11.3
vertex -4.7 0.55 11.3
vertex -5.9 0.55 11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 10.1
vertex -5.9 0 10.1
vertex -5.9 0.55 10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4.7 0 10.1
vertex -5.9 0.55 10.1
vertex -4.7 0.55 10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 10.1
vertex -5.9 0 11.3
vertex -5.9 0.55 11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5.9 0 10.1
vertex -5.9 0.55 11.3
vertex -5.9 0.55 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 11.3
vertex -4.7 0 10.1
vertex -4.7 0.55 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4.7 0 11.3
vertex -4.7 0.55 10.1
vertex -4.7 0.55 11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -10.1
vertex -3.3 0 -11.3
vertex -2.1 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -10.1
vertex -2.1 0 -11.3
vertex -2.1 0 -10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 1.78 -10.1
vertex -2.1 1.78 -10.1
vertex -2.1 1.78 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 1.78 -10.1
vertex -2.1 1.78 -11.3
vertex -3.3 1.78 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -10.1
vertex -2.1 0 -10.1
vertex -2.1 1.78 -10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -10.1
vertex -2.1 1.78 -10.1
vertex -3.3 1.78 -10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -11.3
vertex -3.3 0 -11.3
vertex -3.3 1.78 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -11.3
vertex -3.3 1.78 -11.3
vertex -2.1 1.78 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -11.3
vertex -3.3 0 -10.1
vertex -3.3 1.78 -10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -11.3
vertex -3.3 1.78 -10.1
vertex -3.3 1.78 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -10.1
vertex -2.1 0 -11.3
vertex -2.1 1.78 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -10.1
vertex -2.1 1.78 -11.3
vertex -2.1 1.78 -10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -10.1
vertex -1.9 0 -11.3
vertex -0.7 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -10.1
vertex -0.7 0 -11.3
vertex -0.7 0 -10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 1.63 -10.1
vertex -0.7 1.63 -10.1
vertex -0.7 1.63 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 1.63 -10.1
vertex -0.7 1.63 -11.3
vertex -1.9 1.63 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -10.1
vertex -0.7 0 -10.1
vertex -0.7 1.63 -10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -10.1
vertex -0.7 1.63 -10.1
vertex -1.9 1.63 -10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -11.3
vertex -1.9 0 -11.3
vertex -1.9 1.63 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -11.3
vertex -1.9 1.63 -11.3
vertex -0.7 1.63 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -11.3
vertex -1.9 0 -10.1
vertex -1.9 1.63 -10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -11.3
vertex -1.9 1.63 -10.1
vertex -1.9 1.63 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -10.1
vertex -0.7 0 -11.3
vertex -0.7 1.63 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -10.1
vertex -0.7 1.63 -11.3
vertex -0.7 1.63 -10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -8.7
vertex -3.3 0 -9.9
vertex -2.1 0 -9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -8.7
vertex -2.1 0 -9.9
vertex -2.1 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 1.88 -8.7
vertex -2.1 1.88 -8.7
vertex -2.1 1.88 -9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 1.88 -8.7
vertex -2.1 1.88 -9.9
vertex -3.3 1.88 -9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -8.7
vertex -2.1 0 -8.7
vertex -2.1 1.88 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -8.7
vertex -2.1 1.88 -8.7
vertex -3.3 1.88 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -9.9
vertex -3.3 0 -9.9
vertex -3.3 1.88 -9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -9.9
vertex -3.3 1.88 -9.9
vertex -2.1 1.88 -9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -9.9
vertex -3.3 0 -8.7
vertex -3.3 1.88 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -9.9
vertex -3.3 1.88 -8.7
vertex -3.3 1.88 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -8.7
vertex -2.1 0 -9.9
vertex -2.1 1.88 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -8.7
vertex -2.1 1.88 -9.9
vertex -2.1 1.88 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -8.7
vertex -1.9 0 -9.9
vertex -0.7 0 -9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -8.7
vertex -0.7 0 -9.9
vertex -0.7 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 2.22 -8.7
vertex -0.7 2.22 -8.7
vertex -0.7 2.22 -9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 2.22 -8.7
vertex -0.7 2.22 -9.9
vertex -1.9 2.22 -9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -8.7
vertex -0.7 0 -8.7
vertex -0.7 2.22 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -8.7
vertex -0.7 2.22 -8.7
vertex -1.9 2.22 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -9.9
vertex -1.9 0 -9.9
vertex -1.9 2.22 -9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -9.9
vertex -1.9 2.22 -9.9
vertex -0.7 2.22 -9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -9.9
vertex -1.9 0 -8.7
vertex -1.9 2.22 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -9.9
vertex -1.9 2.22 -8.7
vertex -1.9 2.22 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -8.7
vertex -0.7 0 -9.9
vertex -0.7 2.22 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -8.7
vertex -0.7 2.22 -9.9
vertex -0.7 2.22 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -2.1
vertex -3.3 0 -3.3
vertex -2.1 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -2.1
vertex -2.1 0 -3.3
vertex -2.1 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 4.74 -2.1
vertex -2.1 4.74 -2.1
vertex -2.1 4.74 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 4.74 -2.1
vertex -2.1 4.74 -3.3
vertex -3.3 4.74 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -2.1
vertex -2.1 0 -2.1
vertex -2.1 4.74 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -2.1
vertex -2.1 4.74 -2.1
vertex -3.3 4.74 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -3.3
vertex -3.3 0 -3.3
vertex -3.3 4.74 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -3.3
vertex -3.3 4.74 -3.3
vertex -2.1 4.74 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -3.3
vertex -3.3 0 -2.1
vertex -3.3 4.74 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -3.3
vertex -3.3 4.74 -2.1
vertex -3.3 4.74 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -2.1
vertex -2.1 0 -3.3
vertex -2.1 4.74 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -2.1
vertex -2.1 4.74 -3.3
vertex -2.1 4.74 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -2.1
vertex -1.9 0 -3.3
vertex -0.7 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -2.1
vertex -0.7 0 -3.3
vertex -0.7 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 3.66 -2.1
vertex -0.7 3.66 -2.1
vertex -0.7 3.66 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 3.66 -2.1
vertex -0.7 3.66 -3.3
vertex -1.9 3.66 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -2.1
vertex -0.7 0 -2.1
vertex -0.7 3.66 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -2.1
vertex -0.7 3.66 -2.1
vertex -1.9 3.66 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -3.3
vertex -1.9 0 -3.3
vertex -1.9 3.66 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -3.3
vertex -1.9 3.66 -3.3
vertex -0.7 3.66 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -3.3
vertex -1.9 0 -2.1
vertex -1.9 3.66 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -3.3
vertex -1.9 3.66 -2.1
vertex -1.9 3.66 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -2.1
vertex -0.7 0 -3.3
vertex -0.7 3.66 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -2.1
vertex -0.7 3.66 -3.3
vertex -0.7 3.66 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -0.7
vertex -3.3 0 -1.9
vertex -2.1 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.3 0 -0.7
vertex -2.1 0 -1.9
vertex -2.1 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 4.07 -0.7
vertex -2.1 4.07 -0.7
vertex -2.1 4.07 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.3 4.07 -0.7
vertex -2.1 4.07 -1.9
vertex -3.3 4.07 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -0.7
vertex -2.1 0 -0.7
vertex -2.1 4.07 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.3 0 -0.7
vertex -2.1 4.07 -0.7
vertex -3.3 4.07 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -1.9
vertex -3.3 0 -1.9
vertex -3.3 4.07 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.1 0 -1.9
vertex -3.3 4.07 -1.9
vertex -2.1 4.07 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -1.9
vertex -3.3 0 -0.7
vertex -3.3 4.07 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.3 0 -1.9
vertex -3.3 4.07 -0.7
vertex -3.3 4.07 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -0.7
vertex -2.1 0 -1.9
vertex -2.1 4.07 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.1 0 -0.7
vertex -2.1 4.07 -1.9
vertex -2.1 4.07 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.06 4.07 -0.94
vertex -3.06 4.07 -1.66
vertex -2.34 4.07 -1.66
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3.06 4.07 -0.94
vertex -2.34 4.07 -1.66
vertex -2.34 4.07 -0.94
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.06 5.29 -0.94
vertex -2.34 5.29 -0.94
vertex -2.34 5.29 -1.66
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3.06 5.29 -0.94
vertex -2.34 5.29 -1.66
vertex -3.06 5.29 -1.66
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.06 4.07 -0.94
vertex -2.34 4.07 -0.94
vertex -2.34 5.29 -0.94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3.06 4.07 -0.94
vertex -2.34 5.29 -0.94
vertex -3.06 5.29 -0.94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.34 4.07 -1.66
vertex -3.06 4.07 -1.66
vertex -3.06 5.29 -1.66
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2.34 4.07 -1.66
vertex -3.06 5.29 -1.66
vertex -2.34 5.29 -1.66
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.06 4.07 -1.66
vertex -3.06 4.07 -0.94
vertex -3.06 5.29 -0.94
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3.06 4.07 -1.66
vertex -3.06 5.29 -0.94
vertex -3.06 5.29 -1.66
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.34 4.07 -0.94
vertex -2.34 4.07 -1.66
vertex -2.34 5.29 -1.66
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2.34 4.07 -0.94
vertex -2.34 5.29 -1.66
vertex -2.34 5.29 -0.94
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -0.7
vertex -1.9 0 -1.9
vertex -0.7 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1.9 0 -0.7
vertex -0.7 0 -1.9
vertex -0.7 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 5.22 -0.7
vertex -0.7 5.22 -0.7
vertex -0.7 5.22 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1.9 5.22 -0.7
vertex -0.7 5.22 -1.9
vertex -1.9 5.22 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -0.7
vertex -0.7 0 -0.7
vertex -0.7 5.22 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1.9 0 -0.7
vertex -0.7 5.22 -0.7
vertex -1.9 5.22 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -1.9
vertex -1.9 0 -1.9
vertex -1.9 5.22 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -0.7 0 -1.9
vertex -1.9 5.22 -1.9
vertex -0.7 5.22 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -1.9
vertex -1.9 0 -0.7
vertex -1.9 5.22 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1.9 0 -1.9
vertex -1.9 5.22 -0.7
vertex -1.9 5.22 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -0.7
vertex -0.7 0 -1.9
vertex -0.7 5.22 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -0.7 0 -0.7
vertex -0.7 5.22 -1.9
vertex -0.7 5.22 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -10.1
vertex 0.7 0 -11.3
vertex 1.9 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -10.1
vertex 1.9 0 -11.3
vertex 1.9 0 -10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 2.12 -10.1
vertex 1.9 2.12 -10.1
vertex 1.9 2.12 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 2.12 -10.1
vertex 1.9 2.12 -11.3
vertex 0.7 2.12 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -10.1
vertex 1.9 0 -10.1
vertex 1.9 2.12 -10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -10.1
vertex 1.9 2.12 -10.1
vertex 0.7 2.12 -10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -11.3
vertex 0.7 0 -11.3
vertex 0.7 2.12 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -11.3
vertex 0.7 2.12 -11.3
vertex 1.9 2.12 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -11.3
vertex 0.7 0 -10.1
vertex 0.7 2.12 -10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -11.3
vertex 0.7 2.12 -10.1
vertex 0.7 2.12 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -10.1
vertex 1.9 0 -11.3
vertex 1.9 2.12 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -10.1
vertex 1.9 2.12 -11.3
vertex 1.9 2.12 -10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -10.1
vertex 2.1 0 -11.3
vertex 3.3 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -10.1
vertex 3.3 0 -11.3
vertex 3.3 0 -10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 1.57 -10.1
vertex 3.3 1.57 -10.1
vertex 3.3 1.57 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 1.57 -10.1
vertex 3.3 1.57 -11.3
vertex 2.1 1.57 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -10.1
vertex 3.3 0 -10.1
vertex 3.3 1.57 -10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -10.1
vertex 3.3 1.57 -10.1
vertex 2.1 1.57 -10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -11.3
vertex 2.1 0 -11.3
vertex 2.1 1.57 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -11.3
vertex 2.1 1.57 -11.3
vertex 3.3 1.57 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -11.3
vertex 2.1 0 -10.1
vertex 2.1 1.57 -10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -11.3
vertex 2.1 1.57 -10.1
vertex 2.1 1.57 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -10.1
vertex 3.3 0 -11.3
vertex 3.3 1.57 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -10.1
vertex 3.3 1.57 -11.3
vertex 3.3 1.57 -10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -8.7
vertex 0.7 0 -9.9
vertex 1.9 0 -9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -8.7
vertex 1.9 0 -9.9
vertex 1.9 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 1.55 -8.7
vertex 1.9 1.55 -8.7
vertex 1.9 1.55 -9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 1.55 -8.7
vertex 1.9 1.55 -9.9
vertex 0.7 1.55 -9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -8.7
vertex 1.9 0 -8.7
vertex 1.9 1.55 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -8.7
vertex 1.9 1.55 -8.7
vertex 0.7 1.55 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -9.9
vertex 0.7 0 -9.9
vertex 0.7 1.55 -9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -9.9
vertex 0.7 1.55 -9.9
vertex 1.9 1.55 -9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -9.9
vertex 0.7 0 -8.7
vertex 0.7 1.55 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -9.9
vertex 0.7 1.55 -8.7
vertex 0.7 1.55 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -8.7
vertex 1.9 0 -9.9
vertex 1.9 1.55 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -8.7
vertex 1.9 1.55 -9.9
vertex 1.9 1.55 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -8.7
vertex 2.1 0 -9.9
vertex 3.3 0 -9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -8.7
vertex 3.3 0 -9.9
vertex 3.3 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 1.15 -8.7
vertex 3.3 1.15 -8.7
vertex 3.3 1.15 -9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 1.15 -8.7
vertex 3.3 1.15 -9.9
vertex 2.1 1.15 -9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -8.7
vertex 3.3 0 -8.7
vertex 3.3 1.15 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -8.7
vertex 3.3 1.15 -8.7
vertex 2.1 1.15 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -9.9
vertex 2.1 0 -9.9
vertex 2.1 1.15 -9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -9.9
vertex 2.1 1.15 -9.9
vertex 3.3 1.15 -9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -9.9
vertex 2.1 0 -8.7
vertex 2.1 1.15 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -9.9
vertex 2.1 1.15 -8.7
vertex 2.1 1.15 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -8.7
vertex 3.3 0 -9.9
vertex 3.3 1.15 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -8.7
vertex 3.3 1.15 -9.9
vertex 3.3 1.15 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -4.7
vertex 0.7 0 -7.3
vertex 3.3 0 -7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -4.7
vertex 3.3 0 -7.3
vertex 3.3 0 -4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 3.58 -4.7
vertex 3.3 3.58 -4.7
vertex 3.3 3.58 -7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 3.58 -4.7
vertex 3.3 3.58 -7.3
vertex 0.7 3.58 -7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -4.7
vertex 3.3 0 -4.7
vertex 3.3 3.58 -4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -4.7
vertex 3.3 3.58 -4.7
vertex 0.7 3.58 -4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -7.3
vertex 0.7 0 -7.3
vertex 0.7 3.58 -7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -7.3
vertex 0.7 3.58 -7.3
vertex 3.3 3.58 -7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -7.3
vertex 0.7 0 -4.7
vertex 0.7 3.58 -4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -7.3
vertex 0.7 3.58 -4.7
vertex 0.7 3.58 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -4.7
vertex 3.3 0 -7.3
vertex 3.3 3.58 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -4.7
vertex 3.3 3.58 -7.3
vertex 3.3 3.58 -4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -2.1
vertex 0.7 0 -3.3
vertex 1.9 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -2.1
vertex 1.9 0 -3.3
vertex 1.9 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 6.15 -2.1
vertex 1.9 6.15 -2.1
vertex 1.9 6.15 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 6.15 -2.1
vertex 1.9 6.15 -3.3
vertex 0.7 6.15 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -2.1
vertex 1.9 0 -2.1
vertex 1.9 6.15 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -2.1
vertex 1.9 6.15 -2.1
vertex 0.7 6.15 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -3.3
vertex 0.7 0 -3.3
vertex 0.7 6.15 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -3.3
vertex 0.7 6.15 -3.3
vertex 1.9 6.15 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -3.3
vertex 0.7 0 -2.1
vertex 0.7 6.15 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -3.3
vertex 0.7 6.15 -2.1
vertex 0.7 6.15 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -2.1
vertex 1.9 0 -3.3
vertex 1.9 6.15 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -2.1
vertex 1.9 6.15 -3.3
vertex 1.9 6.15 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.94 6.15 -2.34
vertex 0.94 6.15 -3.06
vertex 1.66 6.15 -3.06
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.94 6.15 -2.34
vertex 1.66 6.15 -3.06
vertex 1.66 6.15 -2.34
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.94 8 -2.34
vertex 1.66 8 -2.34
vertex 1.66 8 -3.06
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.94 8 -2.34
vertex 1.66 8 -3.06
vertex 0.94 8 -3.06
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.94 6.15 -2.34
vertex 1.66 6.15 -2.34
vertex 1.66 8 -2.34
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.94 6.15 -2.34
vertex 1.66 8 -2.34
vertex 0.94 8 -2.34
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.66 6.15 -3.06
vertex 0.94 6.15 -3.06
vertex 0.94 8 -3.06
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.66 6.15 -3.06
vertex 0.94 8 -3.06
vertex 1.66 8 -3.06
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.94 6.15 -3.06
vertex 0.94 6.15 -2.34
vertex 0.94 8 -2.34
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.94 6.15 -3.06
vertex 0.94 8 -2.34
vertex 0.94 8 -3.06
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.66 6.15 -2.34
vertex 1.66 6.15 -3.06
vertex 1.66 8 -3.06
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.66 6.15 -2.34
vertex 1.66 8 -3.06
vertex 1.66 8 -2.34
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -2.1
vertex 2.1 0 -3.3
vertex 3.3 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -2.1
vertex 3.3 0 -3.3
vertex 3.3 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 5.77 -2.1
vertex 3.3 5.77 -2.1
vertex 3.3 5.77 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 5.77 -2.1
vertex 3.3 5.77 -3.3
vertex 2.1 5.77 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -2.1
vertex 3.3 0 -2.1
vertex 3.3 5.77 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -2.1
vertex 3.3 5.77 -2.1
vertex 2.1 5.77 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -3.3
vertex 2.1 0 -3.3
vertex 2.1 5.77 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -3.3
vertex 2.1 5.77 -3.3
vertex 3.3 5.77 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -3.3
vertex 2.1 0 -2.1
vertex 2.1 5.77 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -3.3
vertex 2.1 5.77 -2.1
vertex 2.1 5.77 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -2.1
vertex 3.3 0 -3.3
vertex 3.3 5.77 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -2.1
vertex 3.3 5.77 -3.3
vertex 3.3 5.77 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -0.7
vertex 0.7 0 -1.9
vertex 1.9 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 -0.7
vertex 1.9 0 -1.9
vertex 1.9 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 3.43 -0.7
vertex 1.9 3.43 -0.7
vertex 1.9 3.43 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 3.43 -0.7
vertex 1.9 3.43 -1.9
vertex 0.7 3.43 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -0.7
vertex 1.9 0 -0.7
vertex 1.9 3.43 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 -0.7
vertex 1.9 3.43 -0.7
vertex 0.7 3.43 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -1.9
vertex 0.7 0 -1.9
vertex 0.7 3.43 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 -1.9
vertex 0.7 3.43 -1.9
vertex 1.9 3.43 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -1.9
vertex 0.7 0 -0.7
vertex 0.7 3.43 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 -1.9
vertex 0.7 3.43 -0.7
vertex 0.7 3.43 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -0.7
vertex 1.9 0 -1.9
vertex 1.9 3.43 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 -0.7
vertex 1.9 3.43 -1.9
vertex 1.9 3.43 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -0.7
vertex 2.1 0 -1.9
vertex 3.3 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 -0.7
vertex 3.3 0 -1.9
vertex 3.3 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 2.72 -0.7
vertex 3.3 2.72 -0.7
vertex 3.3 2.72 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 2.72 -0.7
vertex 3.3 2.72 -1.9
vertex 2.1 2.72 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -0.7
vertex 3.3 0 -0.7
vertex 3.3 2.72 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 -0.7
vertex 3.3 2.72 -0.7
vertex 2.1 2.72 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -1.9
vertex 2.1 0 -1.9
vertex 2.1 2.72 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 -1.9
vertex 2.1 2.72 -1.9
vertex 3.3 2.72 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -1.9
vertex 2.1 0 -0.7
vertex 2.1 2.72 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 -1.9
vertex 2.1 2.72 -0.7
vertex 2.1 2.72 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -0.7
vertex 3.3 0 -1.9
vertex 3.3 2.72 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 -0.7
vertex 3.3 2.72 -1.9
vertex 3.3 2.72 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.8 0 3.2
vertex 0.8 0 0.8
vertex 3.2 0 0.8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.8 0 3.2
vertex 3.2 0 0.8
vertex 3.2 0 3.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.8 5 3.2
vertex 3.2 5 3.2
vertex 3.2 5 0.8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.8 5 3.2
vertex 3.2 5 0.8
vertex 0.8 5 0.8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.8 0 3.2
vertex 3.2 0 3.2
vertex 3.2 5 3.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.8 0 3.2
vertex 3.2 5 3.2
vertex 0.8 5 3.2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.2 0 0.8
vertex 0.8 0 0.8
vertex 0.8 5 0.8
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.2 0 0.8
vertex 0.8 5 0.8
vertex 3.2 5 0.8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.8 0 0.8
vertex 0.8 0 3.2
vertex 0.8 5 3.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.8 0 0.8
vertex 0.8 5 3.2
vertex 0.8 5 0.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.2 0 3.2
vertex 3.2 0 0.8
vertex 3.2 5 0.8
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.2 0 3.2
vertex 3.2 5 0.8
vertex 3.2 5 3.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.15 5 2.85
vertex 1.15 5 1.15
vertex 2.85 5 1.15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.15 5 2.85
vertex 2.85 5 1.15
vertex 2.85 5 2.85
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.15 9.5 2.85
vertex 2.85 9.5 2.85
vertex 2.85 9.5 1.15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.15 9.5 2.85
vertex 2.85 9.5 1.15
vertex 1.15 9.5 1.15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.15 5 2.85
vertex 2.85 5 2.85
vertex 2.85 9.5 2.85
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.15 5 2.85
vertex 2.85 9.5 2.85
vertex 1.15 9.5 2.85
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.85 5 1.15
vertex 1.15 5 1.15
vertex 1.15 9.5 1.15
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.85 5 1.15
vertex 1.15 9.5 1.15
vertex 2.85 9.5 1.15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.15 5 1.15
vertex 1.15 5 2.85
vertex 1.15 9.5 2.85
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.15 5 1.15
vertex 1.15 9.5 2.85
vertex 1.15 9.5 1.15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.85 5 2.85
vertex 2.85 5 1.15
vertex 2.85 9.5 1.15
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.85 5 2.85
vertex 2.85 9.5 1.15
vertex 2.85 9.5 2.85
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.55 9.5 2.45
vertex 1.55 9.5 1.55
vertex 2.45 9.5 1.55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.55 9.5 2.45
vertex 2.45 9.5 1.55
vertex 2.45 9.5 2.45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.55 13 2.45
vertex 2.45 13 2.45
vertex 2.45 13 1.55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.55 13 2.45
vertex 2.45 13 1.55
vertex 1.55 13 1.55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.55 9.5 2.45
vertex 2.45 9.5 2.45
vertex 2.45 13 2.45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.55 9.5 2.45
vertex 2.45 13 2.45
vertex 1.55 13 2.45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.45 9.5 1.55
vertex 1.55 9.5 1.55
vertex 1.55 13 1.55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.45 9.5 1.55
vertex 1.55 13 1.55
vertex 2.45 13 1.55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.55 9.5 1.55
vertex 1.55 9.5 2.45
vertex 1.55 13 2.45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.55 9.5 1.55
vertex 1.55 13 2.45
vertex 1.55 13 1.55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.45 9.5 2.45
vertex 2.45 9.5 1.55
vertex 2.45 13 1.55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.45 9.5 2.45
vertex 2.45 13 1.55
vertex 2.45 13 2.45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.94 13 2.06
vertex 1.94 13 1.94
vertex 2.06 13 1.94
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1.94 13 2.06
vertex 2.06 13 1.94
vertex 2.06 13 2.06
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.94 15.2 2.06
vertex 2.06 15.2 2.06
vertex 2.06 15.2 1.94
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1.94 15.2 2.06
vertex 2.06 15.2 1.94
vertex 1.94 15.2 1.94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.94 13 2.06
vertex 2.06 13 2.06
vertex 2.06 15.2 2.06
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1.94 13 2.06
vertex 2.06 15.2 2.06
vertex 1.94 15.2 2.06
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.06 13 1.94
vertex 1.94 13 1.94
vertex 1.94 15.2 1.94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2.06 13 1.94
vertex 1.94 15.2 1.94
vertex 2.06 15.2 1.94
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.94 13 1.94
vertex 1.94 13 2.06
vertex 1.94 15.2 2.06
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1.94 13 1.94
vertex 1.94 15.2 2.06
vertex 1.94 15.2 1.94
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.06 13 2.06
vertex 2.06 13 1.94
vertex 2.06 15.2 1.94
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2.06 13 2.06
vertex 2.06 15.2 1.94
vertex 2.06 15.2 2.06
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 5.9
vertex 0.7 0 4.7
vertex 1.9 0 4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 5.9
vertex 1.9 0 4.7
vertex 1.9 0 5.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 0.79 5.9
vertex 1.9 0.79 5.9
vertex 1.9 0.79 4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 0.79 5.9
vertex 1.9 0.79 4.7
vertex 0.7 0.79 4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 5.9
vertex 1.9 0 5.9
vertex 1.9 0.79 5.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 5.9
vertex 1.9 0.79 5.9
vertex 0.7 0.79 5.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 4.7
vertex 0.7 0 4.7
vertex 0.7 0.79 4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 4.7
vertex 0.7 0.79 4.7
vertex 1.9 0.79 4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 4.7
vertex 0.7 0 5.9
vertex 0.7 0.79 5.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 4.7
vertex 0.7 0.79 5.9
vertex 0.7 0.79 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 5.9
vertex 1.9 0 4.7
vertex 1.9 0.79 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 5.9
vertex 1.9 0.79 4.7
vertex 1.9 0.79 5.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 5.9
vertex 2.1 0 4.7
vertex 3.3 0 4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 5.9
vertex 3.3 0 4.7
vertex 3.3 0 5.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 2.59 5.9
vertex 3.3 2.59 5.9
vertex 3.3 2.59 4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 2.59 5.9
vertex 3.3 2.59 4.7
vertex 2.1 2.59 4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 5.9
vertex 3.3 0 5.9
vertex 3.3 2.59 5.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 5.9
vertex 3.3 2.59 5.9
vertex 2.1 2.59 5.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 4.7
vertex 2.1 0 4.7
vertex 2.1 2.59 4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 4.7
vertex 2.1 2.59 4.7
vertex 3.3 2.59 4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 4.7
vertex 2.1 0 5.9
vertex 2.1 2.59 5.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 4.7
vertex 2.1 2.59 5.9
vertex 2.1 2.59 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 5.9
vertex 3.3 0 4.7
vertex 3.3 2.59 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 5.9
vertex 3.3 2.59 4.7
vertex 3.3 2.59 5.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 7.3
vertex 0.7 0 6.1
vertex 1.9 0 6.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0.7 0 7.3
vertex 1.9 0 6.1
vertex 1.9 0 7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 2.55 7.3
vertex 1.9 2.55 7.3
vertex 1.9 2.55 6.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0.7 2.55 7.3
vertex 1.9 2.55 6.1
vertex 0.7 2.55 6.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 7.3
vertex 1.9 0 7.3
vertex 1.9 2.55 7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0.7 0 7.3
vertex 1.9 2.55 7.3
vertex 0.7 2.55 7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 6.1
vertex 0.7 0 6.1
vertex 0.7 2.55 6.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1.9 0 6.1
vertex 0.7 2.55 6.1
vertex 1.9 2.55 6.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 6.1
vertex 0.7 0 7.3
vertex 0.7 2.55 7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0.7 0 6.1
vertex 0.7 2.55 7.3
vertex 0.7 2.55 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 7.3
vertex 1.9 0 6.1
vertex 1.9 2.55 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1.9 0 7.3
vertex 1.9 2.55 6.1
vertex 1.9 2.55 7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 7.3
vertex 2.1 0 6.1
vertex 3.3 0 6.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2.1 0 7.3
vertex 3.3 0 6.1
vertex 3.3 0 7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 2.71 7.3
vertex 3.3 2.71 7.3
vertex 3.3 2.71 6.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2.1 2.71 7.3
vertex 3.3 2.71 6.1
vertex 2.1 2.71 6.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 7.3
vertex 3.3 0 7.3
vertex 3.3 2.71 7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2.1 0 7.3
vertex 3.3 2.71 7.3
vertex 2.1 2.71 7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 6.1
vertex 2.1 0 6.1
vertex 2.1 2.71 6.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3.3 0 6.1
vertex 2.1 2.71 6.1
vertex 3.3 2.71 6.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 6.1
vertex 2.1 0 7.3
vertex 2.1 2.71 7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2.1 0 6.1
vertex 2.1 2.71 7.3
vertex 2.1 2.71 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 7.3
vertex 3.3 0 6.1
vertex 3.3 2.71 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3.3 0 7.3
vertex 3.3 2.71 6.1
vertex 3.3 2.71 7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -10.1
vertex 4.7 0 -11.3
vertex 7.3 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -10.1
vertex 7.3 0 -11.3
vertex 7.3 0 -10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.02 -10.1
vertex 7.3 1.02 -10.1
vertex 7.3 1.02 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.02 -10.1
vertex 7.3 1.02 -11.3
vertex 4.7 1.02 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -10.1
vertex 7.3 0 -10.1
vertex 7.3 1.02 -10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -10.1
vertex 7.3 1.02 -10.1
vertex 4.7 1.02 -10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -11.3
vertex 4.7 0 -11.3
vertex 4.7 1.02 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -11.3
vertex 4.7 1.02 -11.3
vertex 7.3 1.02 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -11.3
vertex 4.7 0 -10.1
vertex 4.7 1.02 -10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -11.3
vertex 4.7 1.02 -10.1
vertex 4.7 1.02 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -10.1
vertex 7.3 0 -11.3
vertex 7.3 1.02 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -10.1
vertex 7.3 1.02 -11.3
vertex 7.3 1.02 -10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -8.7
vertex 4.7 0 -9.9
vertex 7.3 0 -9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -8.7
vertex 7.3 0 -9.9
vertex 7.3 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.69 -8.7
vertex 7.3 0.69 -8.7
vertex 7.3 0.69 -9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.69 -8.7
vertex 7.3 0.69 -9.9
vertex 4.7 0.69 -9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -8.7
vertex 7.3 0 -8.7
vertex 7.3 0.69 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -8.7
vertex 7.3 0.69 -8.7
vertex 4.7 0.69 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -9.9
vertex 4.7 0 -9.9
vertex 4.7 0.69 -9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -9.9
vertex 4.7 0.69 -9.9
vertex 7.3 0.69 -9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -9.9
vertex 4.7 0 -8.7
vertex 4.7 0.69 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -9.9
vertex 4.7 0.69 -8.7
vertex 4.7 0.69 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -8.7
vertex 7.3 0 -9.9
vertex 7.3 0.69 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -8.7
vertex 7.3 0.69 -9.9
vertex 7.3 0.69 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -6.1
vertex 4.7 0 -7.3
vertex 7.3 0 -7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -6.1
vertex 7.3 0 -7.3
vertex 7.3 0 -6.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 2.04 -6.1
vertex 7.3 2.04 -6.1
vertex 7.3 2.04 -7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 2.04 -6.1
vertex 7.3 2.04 -7.3
vertex 4.7 2.04 -7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -6.1
vertex 7.3 0 -6.1
vertex 7.3 2.04 -6.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -6.1
vertex 7.3 2.04 -6.1
vertex 4.7 2.04 -6.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -7.3
vertex 4.7 0 -7.3
vertex 4.7 2.04 -7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -7.3
vertex 4.7 2.04 -7.3
vertex 7.3 2.04 -7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -7.3
vertex 4.7 0 -6.1
vertex 4.7 2.04 -6.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -7.3
vertex 4.7 2.04 -6.1
vertex 4.7 2.04 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -6.1
vertex 7.3 0 -7.3
vertex 7.3 2.04 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -6.1
vertex 7.3 2.04 -7.3
vertex 7.3 2.04 -6.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -4.7
vertex 4.7 0 -5.9
vertex 7.3 0 -5.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -4.7
vertex 7.3 0 -5.9
vertex 7.3 0 -4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.83 -4.7
vertex 7.3 1.83 -4.7
vertex 7.3 1.83 -5.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.83 -4.7
vertex 7.3 1.83 -5.9
vertex 4.7 1.83 -5.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -4.7
vertex 7.3 0 -4.7
vertex 7.3 1.83 -4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -4.7
vertex 7.3 1.83 -4.7
vertex 4.7 1.83 -4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -5.9
vertex 4.7 0 -5.9
vertex 4.7 1.83 -5.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -5.9
vertex 4.7 1.83 -5.9
vertex 7.3 1.83 -5.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -5.9
vertex 4.7 0 -4.7
vertex 4.7 1.83 -4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -5.9
vertex 4.7 1.83 -4.7
vertex 4.7 1.83 -5.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -4.7
vertex 7.3 0 -5.9
vertex 7.3 1.83 -5.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -4.7
vertex 7.3 1.83 -5.9
vertex 7.3 1.83 -4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -2.1
vertex 4.7 0 -3.3
vertex 7.3 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -2.1
vertex 7.3 0 -3.3
vertex 7.3 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.88 -2.1
vertex 7.3 1.88 -2.1
vertex 7.3 1.88 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.88 -2.1
vertex 7.3 1.88 -3.3
vertex 4.7 1.88 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -2.1
vertex 7.3 0 -2.1
vertex 7.3 1.88 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -2.1
vertex 7.3 1.88 -2.1
vertex 4.7 1.88 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -3.3
vertex 4.7 0 -3.3
vertex 4.7 1.88 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -3.3
vertex 4.7 1.88 -3.3
vertex 7.3 1.88 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -3.3
vertex 4.7 0 -2.1
vertex 4.7 1.88 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -3.3
vertex 4.7 1.88 -2.1
vertex 4.7 1.88 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -2.1
vertex 7.3 0 -3.3
vertex 7.3 1.88 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -2.1
vertex 7.3 1.88 -3.3
vertex 7.3 1.88 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -0.7
vertex 4.7 0 -1.9
vertex 7.3 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 -0.7
vertex 7.3 0 -1.9
vertex 7.3 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 3.04 -0.7
vertex 7.3 3.04 -0.7
vertex 7.3 3.04 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 3.04 -0.7
vertex 7.3 3.04 -1.9
vertex 4.7 3.04 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -0.7
vertex 7.3 0 -0.7
vertex 7.3 3.04 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 -0.7
vertex 7.3 3.04 -0.7
vertex 4.7 3.04 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -1.9
vertex 4.7 0 -1.9
vertex 4.7 3.04 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 -1.9
vertex 4.7 3.04 -1.9
vertex 7.3 3.04 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -1.9
vertex 4.7 0 -0.7
vertex 4.7 3.04 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 -1.9
vertex 4.7 3.04 -0.7
vertex 4.7 3.04 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -0.7
vertex 7.3 0 -1.9
vertex 7.3 3.04 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 -0.7
vertex 7.3 3.04 -1.9
vertex 7.3 3.04 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 1.9
vertex 4.7 0 0.7
vertex 7.3 0 0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 1.9
vertex 7.3 0 0.7
vertex 7.3 0 1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 3.47 1.9
vertex 7.3 3.47 1.9
vertex 7.3 3.47 0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 3.47 1.9
vertex 7.3 3.47 0.7
vertex 4.7 3.47 0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 1.9
vertex 7.3 0 1.9
vertex 7.3 3.47 1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 1.9
vertex 7.3 3.47 1.9
vertex 4.7 3.47 1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 0.7
vertex 4.7 0 0.7
vertex 4.7 3.47 0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 0.7
vertex 4.7 3.47 0.7
vertex 7.3 3.47 0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 0.7
vertex 4.7 0 1.9
vertex 4.7 3.47 1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 0.7
vertex 4.7 3.47 1.9
vertex 4.7 3.47 0.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 1.9
vertex 7.3 0 0.7
vertex 7.3 3.47 0.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 1.9
vertex 7.3 3.47 0.7
vertex 7.3 3.47 1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 3.3
vertex 4.7 0 2.1
vertex 7.3 0 2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 3.3
vertex 7.3 0 2.1
vertex 7.3 0 3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.45 3.3
vertex 7.3 1.45 3.3
vertex 7.3 1.45 2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.45 3.3
vertex 7.3 1.45 2.1
vertex 4.7 1.45 2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 3.3
vertex 7.3 0 3.3
vertex 7.3 1.45 3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 3.3
vertex 7.3 1.45 3.3
vertex 4.7 1.45 3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 2.1
vertex 4.7 0 2.1
vertex 4.7 1.45 2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 2.1
vertex 4.7 1.45 2.1
vertex 7.3 1.45 2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 2.1
vertex 4.7 0 3.3
vertex 4.7 1.45 3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 2.1
vertex 4.7 1.45 3.3
vertex 4.7 1.45 2.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 3.3
vertex 7.3 0 2.1
vertex 7.3 1.45 2.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 3.3
vertex 7.3 1.45 2.1
vertex 7.3 1.45 3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 5.9
vertex 4.7 0 4.7
vertex 5.9 0 4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 5.9
vertex 5.9 0 4.7
vertex 5.9 0 5.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.98 5.9
vertex 5.9 0.98 5.9
vertex 5.9 0.98 4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.98 5.9
vertex 5.9 0.98 4.7
vertex 4.7 0.98 4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 5.9
vertex 5.9 0 5.9
vertex 5.9 0.98 5.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 5.9
vertex 5.9 0.98 5.9
vertex 4.7 0.98 5.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5.9 0 4.7
vertex 4.7 0 4.7
vertex 4.7 0.98 4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5.9 0 4.7
vertex 4.7 0.98 4.7
vertex 5.9 0.98 4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 4.7
vertex 4.7 0 5.9
vertex 4.7 0.98 5.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 4.7
vertex 4.7 0.98 5.9
vertex 4.7 0.98 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 0 5.9
vertex 5.9 0 4.7
vertex 5.9 0.98 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 0 5.9
vertex 5.9 0.98 4.7
vertex 5.9 0.98 5.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 0 5.9
vertex 6.1 0 4.7
vertex 7.3 0 4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 0 5.9
vertex 7.3 0 4.7
vertex 7.3 0 5.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.1 2.09 5.9
vertex 7.3 2.09 5.9
vertex 7.3 2.09 4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.1 2.09 5.9
vertex 7.3 2.09 4.7
vertex 6.1 2.09 4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 0 5.9
vertex 7.3 0 5.9
vertex 7.3 2.09 5.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 0 5.9
vertex 7.3 2.09 5.9
vertex 6.1 2.09 5.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 4.7
vertex 6.1 0 4.7
vertex 6.1 2.09 4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 4.7
vertex 6.1 2.09 4.7
vertex 7.3 2.09 4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 0 4.7
vertex 6.1 0 5.9
vertex 6.1 2.09 5.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 0 4.7
vertex 6.1 2.09 5.9
vertex 6.1 2.09 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 5.9
vertex 7.3 0 4.7
vertex 7.3 2.09 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 5.9
vertex 7.3 2.09 4.7
vertex 7.3 2.09 5.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 7.3
vertex 4.7 0 6.1
vertex 5.9 0 6.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 7.3
vertex 5.9 0 6.1
vertex 5.9 0 7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.86 7.3
vertex 5.9 0.86 7.3
vertex 5.9 0.86 6.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.86 7.3
vertex 5.9 0.86 6.1
vertex 4.7 0.86 6.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 7.3
vertex 5.9 0 7.3
vertex 5.9 0.86 7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 7.3
vertex 5.9 0.86 7.3
vertex 4.7 0.86 7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5.9 0 6.1
vertex 4.7 0 6.1
vertex 4.7 0.86 6.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5.9 0 6.1
vertex 4.7 0.86 6.1
vertex 5.9 0.86 6.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 6.1
vertex 4.7 0 7.3
vertex 4.7 0.86 7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 6.1
vertex 4.7 0.86 7.3
vertex 4.7 0.86 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 0 7.3
vertex 5.9 0 6.1
vertex 5.9 0.86 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5.9 0 7.3
vertex 5.9 0.86 6.1
vertex 5.9 0.86 7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 0 7.3
vertex 6.1 0 6.1
vertex 7.3 0 6.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6.1 0 7.3
vertex 7.3 0 6.1
vertex 7.3 0 7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.1 2.43 7.3
vertex 7.3 2.43 7.3
vertex 7.3 2.43 6.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6.1 2.43 7.3
vertex 7.3 2.43 6.1
vertex 6.1 2.43 6.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 0 7.3
vertex 7.3 0 7.3
vertex 7.3 2.43 7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6.1 0 7.3
vertex 7.3 2.43 7.3
vertex 6.1 2.43 7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 6.1
vertex 6.1 0 6.1
vertex 6.1 2.43 6.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 6.1
vertex 6.1 2.43 6.1
vertex 7.3 2.43 6.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 0 6.1
vertex 6.1 0 7.3
vertex 6.1 2.43 7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6.1 0 6.1
vertex 6.1 2.43 7.3
vertex 6.1 2.43 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 7.3
vertex 7.3 0 6.1
vertex 7.3 2.43 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 7.3
vertex 7.3 2.43 6.1
vertex 7.3 2.43 7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 9.9
vertex 4.7 0 8.7
vertex 7.3 0 8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 9.9
vertex 7.3 0 8.7
vertex 7.3 0 9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.96 9.9
vertex 7.3 1.96 9.9
vertex 7.3 1.96 8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 1.96 9.9
vertex 7.3 1.96 8.7
vertex 4.7 1.96 8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 9.9
vertex 7.3 0 9.9
vertex 7.3 1.96 9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 9.9
vertex 7.3 1.96 9.9
vertex 4.7 1.96 9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 8.7
vertex 4.7 0 8.7
vertex 4.7 1.96 8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 8.7
vertex 4.7 1.96 8.7
vertex 7.3 1.96 8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 8.7
vertex 4.7 0 9.9
vertex 4.7 1.96 9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 8.7
vertex 4.7 1.96 9.9
vertex 4.7 1.96 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 9.9
vertex 7.3 0 8.7
vertex 7.3 1.96 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 9.9
vertex 7.3 1.96 8.7
vertex 7.3 1.96 9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 11.3
vertex 4.7 0 10.1
vertex 7.3 0 10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4.7 0 11.3
vertex 7.3 0 10.1
vertex 7.3 0 11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.8 11.3
vertex 7.3 0.8 11.3
vertex 7.3 0.8 10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4.7 0.8 11.3
vertex 7.3 0.8 10.1
vertex 4.7 0.8 10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 11.3
vertex 7.3 0 11.3
vertex 7.3 0.8 11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4.7 0 11.3
vertex 7.3 0.8 11.3
vertex 4.7 0.8 11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 10.1
vertex 4.7 0 10.1
vertex 4.7 0.8 10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7.3 0 10.1
vertex 4.7 0.8 10.1
vertex 7.3 0.8 10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 10.1
vertex 4.7 0 11.3
vertex 4.7 0.8 11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4.7 0 10.1
vertex 4.7 0.8 11.3
vertex 4.7 0.8 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 11.3
vertex 7.3 0 10.1
vertex 7.3 0.8 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7.3 0 11.3
vertex 7.3 0.8 10.1
vertex 7.3 0.8 11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -10.1
vertex 8.7 0 -11.3
vertex 9.9 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -10.1
vertex 9.9 0 -11.3
vertex 9.9 0 -10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.92 -10.1
vertex 9.9 0.92 -10.1
vertex 9.9 0.92 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.92 -10.1
vertex 9.9 0.92 -11.3
vertex 8.7 0.92 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -10.1
vertex 9.9 0 -10.1
vertex 9.9 0.92 -10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -10.1
vertex 9.9 0.92 -10.1
vertex 8.7 0.92 -10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -11.3
vertex 8.7 0 -11.3
vertex 8.7 0.92 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -11.3
vertex 8.7 0.92 -11.3
vertex 9.9 0.92 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -11.3
vertex 8.7 0 -10.1
vertex 8.7 0.92 -10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -11.3
vertex 8.7 0.92 -10.1
vertex 8.7 0.92 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -10.1
vertex 9.9 0 -11.3
vertex 9.9 0.92 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -10.1
vertex 9.9 0.92 -11.3
vertex 9.9 0.92 -10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -10.1
vertex 10.1 0 -11.3
vertex 11.3 0 -11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -10.1
vertex 11.3 0 -11.3
vertex 11.3 0 -10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.72 -10.1
vertex 11.3 0.72 -10.1
vertex 11.3 0.72 -11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.72 -10.1
vertex 11.3 0.72 -11.3
vertex 10.1 0.72 -11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -10.1
vertex 11.3 0 -10.1
vertex 11.3 0.72 -10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -10.1
vertex 11.3 0.72 -10.1
vertex 10.1 0.72 -10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -11.3
vertex 10.1 0 -11.3
vertex 10.1 0.72 -11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -11.3
vertex 10.1 0.72 -11.3
vertex 11.3 0.72 -11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -11.3
vertex 10.1 0 -10.1
vertex 10.1 0.72 -10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -11.3
vertex 10.1 0.72 -10.1
vertex 10.1 0.72 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -10.1
vertex 11.3 0 -11.3
vertex 11.3 0.72 -11.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -10.1
vertex 11.3 0.72 -11.3
vertex 11.3 0.72 -10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -8.7
vertex 8.7 0 -9.9
vertex 9.9 0 -9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -8.7
vertex 9.9 0 -9.9
vertex 9.9 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.7 -8.7
vertex 9.9 0.7 -8.7
vertex 9.9 0.7 -9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.7 -8.7
vertex 9.9 0.7 -9.9
vertex 8.7 0.7 -9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -8.7
vertex 9.9 0 -8.7
vertex 9.9 0.7 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -8.7
vertex 9.9 0.7 -8.7
vertex 8.7 0.7 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -9.9
vertex 8.7 0 -9.9
vertex 8.7 0.7 -9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -9.9
vertex 8.7 0.7 -9.9
vertex 9.9 0.7 -9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -9.9
vertex 8.7 0 -8.7
vertex 8.7 0.7 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -9.9
vertex 8.7 0.7 -8.7
vertex 8.7 0.7 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -8.7
vertex 9.9 0 -9.9
vertex 9.9 0.7 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -8.7
vertex 9.9 0.7 -9.9
vertex 9.9 0.7 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -8.7
vertex 10.1 0 -9.9
vertex 11.3 0 -9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -8.7
vertex 11.3 0 -9.9
vertex 11.3 0 -8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 1.61 -8.7
vertex 11.3 1.61 -8.7
vertex 11.3 1.61 -9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 1.61 -8.7
vertex 11.3 1.61 -9.9
vertex 10.1 1.61 -9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -8.7
vertex 11.3 0 -8.7
vertex 11.3 1.61 -8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -8.7
vertex 11.3 1.61 -8.7
vertex 10.1 1.61 -8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -9.9
vertex 10.1 0 -9.9
vertex 10.1 1.61 -9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -9.9
vertex 10.1 1.61 -9.9
vertex 11.3 1.61 -9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -9.9
vertex 10.1 0 -8.7
vertex 10.1 1.61 -8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -9.9
vertex 10.1 1.61 -8.7
vertex 10.1 1.61 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -8.7
vertex 11.3 0 -9.9
vertex 11.3 1.61 -9.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -8.7
vertex 11.3 1.61 -9.9
vertex 11.3 1.61 -8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -4.7
vertex 8.7 0 -7.3
vertex 11.3 0 -7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -4.7
vertex 11.3 0 -7.3
vertex 11.3 0 -4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.9 -4.7
vertex 11.3 0.9 -4.7
vertex 11.3 0.9 -7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.9 -4.7
vertex 11.3 0.9 -7.3
vertex 8.7 0.9 -7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -4.7
vertex 11.3 0 -4.7
vertex 11.3 0.9 -4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -4.7
vertex 11.3 0.9 -4.7
vertex 8.7 0.9 -4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -7.3
vertex 8.7 0 -7.3
vertex 8.7 0.9 -7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -7.3
vertex 8.7 0.9 -7.3
vertex 11.3 0.9 -7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -7.3
vertex 8.7 0 -4.7
vertex 8.7 0.9 -4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -7.3
vertex 8.7 0.9 -4.7
vertex 8.7 0.9 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -4.7
vertex 11.3 0 -7.3
vertex 11.3 0.9 -7.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -4.7
vertex 11.3 0.9 -7.3
vertex 11.3 0.9 -4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -2.1
vertex 8.7 0 -3.3
vertex 9.9 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -2.1
vertex 9.9 0 -3.3
vertex 9.9 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.81 -2.1
vertex 9.9 0.81 -2.1
vertex 9.9 0.81 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.81 -2.1
vertex 9.9 0.81 -3.3
vertex 8.7 0.81 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -2.1
vertex 9.9 0 -2.1
vertex 9.9 0.81 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -2.1
vertex 9.9 0.81 -2.1
vertex 8.7 0.81 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -3.3
vertex 8.7 0 -3.3
vertex 8.7 0.81 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -3.3
vertex 8.7 0.81 -3.3
vertex 9.9 0.81 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -3.3
vertex 8.7 0 -2.1
vertex 8.7 0.81 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -3.3
vertex 8.7 0.81 -2.1
vertex 8.7 0.81 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -2.1
vertex 9.9 0 -3.3
vertex 9.9 0.81 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -2.1
vertex 9.9 0.81 -3.3
vertex 9.9 0.81 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -2.1
vertex 10.1 0 -3.3
vertex 11.3 0 -3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -2.1
vertex 11.3 0 -3.3
vertex 11.3 0 -2.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 1.62 -2.1
vertex 11.3 1.62 -2.1
vertex 11.3 1.62 -3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 1.62 -2.1
vertex 11.3 1.62 -3.3
vertex 10.1 1.62 -3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -2.1
vertex 11.3 0 -2.1
vertex 11.3 1.62 -2.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -2.1
vertex 11.3 1.62 -2.1
vertex 10.1 1.62 -2.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -3.3
vertex 10.1 0 -3.3
vertex 10.1 1.62 -3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -3.3
vertex 10.1 1.62 -3.3
vertex 11.3 1.62 -3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -3.3
vertex 10.1 0 -2.1
vertex 10.1 1.62 -2.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -3.3
vertex 10.1 1.62 -2.1
vertex 10.1 1.62 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -2.1
vertex 11.3 0 -3.3
vertex 11.3 1.62 -3.3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -2.1
vertex 11.3 1.62 -3.3
vertex 11.3 1.62 -2.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -0.7
vertex 8.7 0 -1.9
vertex 9.9 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 -0.7
vertex 9.9 0 -1.9
vertex 9.9 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 2.33 -0.7
vertex 9.9 2.33 -0.7
vertex 9.9 2.33 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 2.33 -0.7
vertex 9.9 2.33 -1.9
vertex 8.7 2.33 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -0.7
vertex 9.9 0 -0.7
vertex 9.9 2.33 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 -0.7
vertex 9.9 2.33 -0.7
vertex 8.7 2.33 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -1.9
vertex 8.7 0 -1.9
vertex 8.7 2.33 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 -1.9
vertex 8.7 2.33 -1.9
vertex 9.9 2.33 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -1.9
vertex 8.7 0 -0.7
vertex 8.7 2.33 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 -1.9
vertex 8.7 2.33 -0.7
vertex 8.7 2.33 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -0.7
vertex 9.9 0 -1.9
vertex 9.9 2.33 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 -0.7
vertex 9.9 2.33 -1.9
vertex 9.9 2.33 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -0.7
vertex 10.1 0 -1.9
vertex 11.3 0 -1.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 -0.7
vertex 11.3 0 -1.9
vertex 11.3 0 -0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.46 -0.7
vertex 11.3 0.46 -0.7
vertex 11.3 0.46 -1.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.46 -0.7
vertex 11.3 0.46 -1.9
vertex 10.1 0.46 -1.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -0.7
vertex 11.3 0 -0.7
vertex 11.3 0.46 -0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 -0.7
vertex 11.3 0.46 -0.7
vertex 10.1 0.46 -0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -1.9
vertex 10.1 0 -1.9
vertex 10.1 0.46 -1.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 -1.9
vertex 10.1 0.46 -1.9
vertex 11.3 0.46 -1.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -1.9
vertex 10.1 0 -0.7
vertex 10.1 0.46 -0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 -1.9
vertex 10.1 0.46 -0.7
vertex 10.1 0.46 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -0.7
vertex 11.3 0 -1.9
vertex 11.3 0.46 -1.9
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 -0.7
vertex 11.3 0.46 -1.9
vertex 11.3 0.46 -0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 3.3
vertex 8.7 0 0.7
vertex 11.3 0 0.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 3.3
vertex 11.3 0 0.7
vertex 11.3 0 3.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.87 3.3
vertex 11.3 1.87 3.3
vertex 11.3 1.87 0.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.87 3.3
vertex 11.3 1.87 0.7
vertex 8.7 1.87 0.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 3.3
vertex 11.3 0 3.3
vertex 11.3 1.87 3.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 3.3
vertex 11.3 1.87 3.3
vertex 8.7 1.87 3.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 0.7
vertex 8.7 0 0.7
vertex 8.7 1.87 0.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 0.7
vertex 8.7 1.87 0.7
vertex 11.3 1.87 0.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 0.7
vertex 8.7 0 3.3
vertex 8.7 1.87 3.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 0.7
vertex 8.7 1.87 3.3
vertex 8.7 1.87 0.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 3.3
vertex 11.3 0 0.7
vertex 11.3 1.87 0.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 3.3
vertex 11.3 1.87 0.7
vertex 11.3 1.87 3.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 5.9
vertex 8.7 0 4.7
vertex 9.9 0 4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 5.9
vertex 9.9 0 4.7
vertex 9.9 0 5.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.48 5.9
vertex 9.9 0.48 5.9
vertex 9.9 0.48 4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 0.48 5.9
vertex 9.9 0.48 4.7
vertex 8.7 0.48 4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 5.9
vertex 9.9 0 5.9
vertex 9.9 0.48 5.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 5.9
vertex 9.9 0.48 5.9
vertex 8.7 0.48 5.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 4.7
vertex 8.7 0 4.7
vertex 8.7 0.48 4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 4.7
vertex 8.7 0.48 4.7
vertex 9.9 0.48 4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 4.7
vertex 8.7 0 5.9
vertex 8.7 0.48 5.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 4.7
vertex 8.7 0.48 5.9
vertex 8.7 0.48 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 5.9
vertex 9.9 0 4.7
vertex 9.9 0.48 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 5.9
vertex 9.9 0.48 4.7
vertex 9.9 0.48 5.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 5.9
vertex 10.1 0 4.7
vertex 11.3 0 4.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 5.9
vertex 11.3 0 4.7
vertex 11.3 0 5.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.39 5.9
vertex 11.3 0.39 5.9
vertex 11.3 0.39 4.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.39 5.9
vertex 11.3 0.39 4.7
vertex 10.1 0.39 4.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 5.9
vertex 11.3 0 5.9
vertex 11.3 0.39 5.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 5.9
vertex 11.3 0.39 5.9
vertex 10.1 0.39 5.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 4.7
vertex 10.1 0 4.7
vertex 10.1 0.39 4.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 4.7
vertex 10.1 0.39 4.7
vertex 11.3 0.39 4.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 4.7
vertex 10.1 0 5.9
vertex 10.1 0.39 5.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 4.7
vertex 10.1 0.39 5.9
vertex 10.1 0.39 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 5.9
vertex 11.3 0 4.7
vertex 11.3 0.39 4.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 5.9
vertex 11.3 0.39 4.7
vertex 11.3 0.39 5.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 7.3
vertex 8.7 0 6.1
vertex 9.9 0 6.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 7.3
vertex 9.9 0 6.1
vertex 9.9 0 7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.55 7.3
vertex 9.9 1.55 7.3
vertex 9.9 1.55 6.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.55 7.3
vertex 9.9 1.55 6.1
vertex 8.7 1.55 6.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 7.3
vertex 9.9 0 7.3
vertex 9.9 1.55 7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 7.3
vertex 9.9 1.55 7.3
vertex 8.7 1.55 7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 6.1
vertex 8.7 0 6.1
vertex 8.7 1.55 6.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9.9 0 6.1
vertex 8.7 1.55 6.1
vertex 9.9 1.55 6.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 6.1
vertex 8.7 0 7.3
vertex 8.7 1.55 7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 6.1
vertex 8.7 1.55 7.3
vertex 8.7 1.55 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 7.3
vertex 9.9 0 6.1
vertex 9.9 1.55 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9.9 0 7.3
vertex 9.9 1.55 6.1
vertex 9.9 1.55 7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 7.3
vertex 10.1 0 6.1
vertex 11.3 0 6.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10.1 0 7.3
vertex 11.3 0 6.1
vertex 11.3 0 7.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.78 7.3
vertex 11.3 0.78 7.3
vertex 11.3 0.78 6.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10.1 0.78 7.3
vertex 11.3 0.78 6.1
vertex 10.1 0.78 6.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 7.3
vertex 11.3 0 7.3
vertex 11.3 0.78 7.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10.1 0 7.3
vertex 11.3 0.78 7.3
vertex 10.1 0.78 7.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 6.1
vertex 10.1 0 6.1
vertex 10.1 0.78 6.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 6.1
vertex 10.1 0.78 6.1
vertex 11.3 0.78 6.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 6.1
vertex 10.1 0 7.3
vertex 10.1 0.78 7.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10.1 0 6.1
vertex 10.1 0.78 7.3
vertex 10.1 0.78 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 7.3
vertex 11.3 0 6.1
vertex 11.3 0.78 6.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 7.3
vertex 11.3 0.78 6.1
vertex 11.3 0.78 7.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 9.9
vertex 8.7 0 8.7
vertex 11.3 0 8.7
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 9.9
vertex 11.3 0 8.7
vertex 11.3 0 9.9
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.31 9.9
vertex 11.3 1.31 9.9
vertex 11.3 1.31 8.7
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.31 9.9
vertex 11.3 1.31 8.7
vertex 8.7 1.31 8.7
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 9.9
vertex 11.3 0 9.9
vertex 11.3 1.31 9.9
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 9.9
vertex 11.3 1.31 9.9
vertex 8.7 1.31 9.9
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 8.7
vertex 8.7 0 8.7
vertex 8.7 1.31 8.7
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 8.7
vertex 8.7 1.31 8.7
vertex 11.3 1.31 8.7
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 8.7
vertex 8.7 0 9.9
vertex 8.7 1.31 9.9
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 8.7
vertex 8.7 1.31 9.9
vertex 8.7 1.31 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 9.9
vertex 11.3 0 8.7
vertex 11.3 1.31 8.7
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 9.9
vertex 11.3 1.31 8.7
vertex 11.3 1.31 9.9
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 11.3
vertex 8.7 0 10.1
vertex 11.3 0 10.1
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8.7 0 11.3
vertex 11.3 0 10.1
vertex 11.3 0 11.3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.46 11.3
vertex 11.3 1.46 11.3
vertex 11.3 1.46 10.1
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8.7 1.46 11.3
vertex 11.3 1.46 10.1
vertex 8.7 1.46 10.1
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 11.3
vertex 11.3 0 11.3
vertex 11.3 1.46 11.3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8.7 0 11.3
vertex 11.3 1.46 11.3
vertex 8.7 1.46 11.3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 10.1
vertex 8.7 0 10.1
vertex 8.7 1.46 10.1
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11.3 0 10.1
vertex 8.7 1.46 10.1
vertex 11.3 1.46 10.1
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 10.1
vertex 8.7 0 11.3
vertex 8.7 1.46 11.3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8.7 0 10.1
vertex 8.7 1.46 11.3
vertex 8.7 1.46 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 11.3
vertex 11.3 0 10.1
vertex 11.3 1.46 10.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11.3 0 11.3
vertex 11.3 1.46 10.1
vertex 11.3 1.46 11.3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -0.4 0.61
vertex -12 -0.4 -12
vertex -11 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -0.4 0.61
vertex -11 -0.4 -12
vertex -11 -0.4 0.61
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 0 0.61
vertex -11 0 0.61
vertex -11 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 0 0.61
vertex -11 0 -12
vertex -12 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -0.4 0.61
vertex -11 -0.4 0.61
vertex -11 0 0.61
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -0.4 0.61
vertex -11 0 0.61
vertex -12 0 0.61
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -0.4 -12
vertex -12 -0.4 -12
vertex -12 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -0.4 -12
vertex -12 0 -12
vertex -11 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -0.4 -12
vertex -12 -0.4 0.61
vertex -12 0 0.61
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -0.4 -12
vertex -12 0 0.61
vertex -12 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -0.4 0.61
vertex -11 -0.4 -12
vertex -11 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -0.4 0.61
vertex -11 0 -12
vertex -11 0 0.61
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -0.4 12
vertex -12 -0.4 5.41
vertex -11 -0.4 5.41
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -12 -0.4 12
vertex -11 -0.4 5.41
vertex -11 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 0 12
vertex -11 0 12
vertex -11 0 5.41
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -12 0 12
vertex -11 0 5.41
vertex -12 0 5.41
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -0.4 12
vertex -11 -0.4 12
vertex -11 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -12 -0.4 12
vertex -11 0 12
vertex -12 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -0.4 5.41
vertex -12 -0.4 5.41
vertex -12 0 5.41
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -11 -0.4 5.41
vertex -12 0 5.41
vertex -11 0 5.41
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -0.4 5.41
vertex -12 -0.4 12
vertex -12 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -12 -0.4 5.41
vertex -12 0 12
vertex -12 0 5.41
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -0.4 12
vertex -11 -0.4 5.41
vertex -11 0 5.41
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -11 -0.4 12
vertex -11 0 5.41
vertex -11 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -0.4 0.93
vertex -11 -0.4 -12
vertex -10 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -0.4 0.93
vertex -10 -0.4 -12
vertex -10 -0.4 0.93
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 0 0.93
vertex -10 0 0.93
vertex -10 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 0 0.93
vertex -10 0 -12
vertex -11 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -0.4 0.93
vertex -10 -0.4 0.93
vertex -10 0 0.93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -0.4 0.93
vertex -10 0 0.93
vertex -11 0 0.93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -0.4 -12
vertex -11 -0.4 -12
vertex -11 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -0.4 -12
vertex -11 0 -12
vertex -10 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -0.4 -12
vertex -11 -0.4 0.93
vertex -11 0 0.93
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -0.4 -12
vertex -11 0 0.93
vertex -11 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -0.4 0.93
vertex -10 -0.4 -12
vertex -10 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -0.4 0.93
vertex -10 0 -12
vertex -10 0 0.93
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -0.4 12
vertex -11 -0.4 5.73
vertex -10 -0.4 5.73
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -11 -0.4 12
vertex -10 -0.4 5.73
vertex -10 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 0 12
vertex -10 0 12
vertex -10 0 5.73
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -11 0 12
vertex -10 0 5.73
vertex -11 0 5.73
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -0.4 12
vertex -10 -0.4 12
vertex -10 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -11 -0.4 12
vertex -10 0 12
vertex -11 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -0.4 5.73
vertex -11 -0.4 5.73
vertex -11 0 5.73
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -10 -0.4 5.73
vertex -11 0 5.73
vertex -10 0 5.73
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -0.4 5.73
vertex -11 -0.4 12
vertex -11 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -11 -0.4 5.73
vertex -11 0 12
vertex -11 0 5.73
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -0.4 12
vertex -10 -0.4 5.73
vertex -10 0 5.73
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -10 -0.4 12
vertex -10 0 5.73
vertex -10 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -0.4 1.31
vertex -10 -0.4 -12
vertex -9 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -0.4 1.31
vertex -9 -0.4 -12
vertex -9 -0.4 1.31
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 0 1.31
vertex -9 0 1.31
vertex -9 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 0 1.31
vertex -9 0 -12
vertex -10 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -0.4 1.31
vertex -9 -0.4 1.31
vertex -9 0 1.31
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -0.4 1.31
vertex -9 0 1.31
vertex -10 0 1.31
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -0.4 -12
vertex -10 -0.4 -12
vertex -10 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -0.4 -12
vertex -10 0 -12
vertex -9 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 -0.4 -12
vertex -10 -0.4 1.31
vertex -10 0 1.31
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 -0.4 -12
vertex -10 0 1.31
vertex -10 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -0.4 1.31
vertex -9 -0.4 -12
vertex -9 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -0.4 1.31
vertex -9 0 -12
vertex -9 0 1.31
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -0.4 12
vertex -10 -0.4 6.11
vertex -9 -0.4 6.11
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -10 -0.4 12
vertex -9 -0.4 6.11
vertex -9 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 0 12
vertex -9 0 12
vertex -9 0 6.11
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -10 0 12
vertex -9 0 6.11
vertex -10 0 6.11
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -0.4 12
vertex -9 -0.4 12
vertex -9 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -10 -0.4 12
vertex -9 0 12
vertex -10 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -0.4 6.11
vertex -10 -0.4 6.11
vertex -10 0 6.11
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -0.4 6.11
vertex -10 0 6.11
vertex -9 0 6.11
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 -0.4 6.11
vertex -10 -0.4 12
vertex -10 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -10 -0.4 6.11
vertex -10 0 12
vertex -10 0 6.11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -0.4 12
vertex -9 -0.4 6.11
vertex -9 0 6.11
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -9 -0.4 12
vertex -9 0 6.11
vertex -9 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -0.4 1.76
vertex -9 -0.4 -12
vertex -8 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -0.4 1.76
vertex -8 -0.4 -12
vertex -8 -0.4 1.76
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 0 1.76
vertex -8 0 1.76
vertex -8 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 0 1.76
vertex -8 0 -12
vertex -9 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -0.4 1.76
vertex -8 -0.4 1.76
vertex -8 0 1.76
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -0.4 1.76
vertex -8 0 1.76
vertex -9 0 1.76
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -0.4 -12
vertex -9 -0.4 -12
vertex -9 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -0.4 -12
vertex -9 0 -12
vertex -8 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 -0.4 -12
vertex -9 -0.4 1.76
vertex -9 0 1.76
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 -0.4 -12
vertex -9 0 1.76
vertex -9 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -0.4 1.76
vertex -8 -0.4 -12
vertex -8 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -0.4 1.76
vertex -8 0 -12
vertex -8 0 1.76
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -0.4 12
vertex -9 -0.4 6.56
vertex -8 -0.4 6.56
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -9 -0.4 12
vertex -8 -0.4 6.56
vertex -8 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 0 12
vertex -8 0 12
vertex -8 0 6.56
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -9 0 12
vertex -8 0 6.56
vertex -9 0 6.56
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -0.4 12
vertex -8 -0.4 12
vertex -8 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -0.4 12
vertex -8 0 12
vertex -9 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -0.4 6.56
vertex -9 -0.4 6.56
vertex -9 0 6.56
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -8 -0.4 6.56
vertex -9 0 6.56
vertex -8 0 6.56
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 -0.4 6.56
vertex -9 -0.4 12
vertex -9 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -9 -0.4 6.56
vertex -9 0 12
vertex -9 0 6.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -0.4 12
vertex -8 -0.4 6.56
vertex -8 0 6.56
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -8 -0.4 12
vertex -8 0 6.56
vertex -8 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -0.4 2.27
vertex -8 -0.4 -12
vertex -7 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -0.4 2.27
vertex -7 -0.4 -12
vertex -7 -0.4 2.27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 0 2.27
vertex -7 0 2.27
vertex -7 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 0 2.27
vertex -7 0 -12
vertex -8 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -0.4 2.27
vertex -7 -0.4 2.27
vertex -7 0 2.27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -0.4 2.27
vertex -7 0 2.27
vertex -8 0 2.27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -0.4 -12
vertex -8 -0.4 -12
vertex -8 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -0.4 -12
vertex -8 0 -12
vertex -7 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -0.4 -12
vertex -8 -0.4 2.27
vertex -8 0 2.27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -0.4 -12
vertex -8 0 2.27
vertex -8 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -0.4 2.27
vertex -7 -0.4 -12
vertex -7 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -0.4 2.27
vertex -7 0 -12
vertex -7 0 2.27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -0.4 12
vertex -8 -0.4 7.07
vertex -7 -0.4 7.07
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -8 -0.4 12
vertex -7 -0.4 7.07
vertex -7 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 0 12
vertex -7 0 12
vertex -7 0 7.07
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -8 0 12
vertex -7 0 7.07
vertex -8 0 7.07
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -0.4 12
vertex -7 -0.4 12
vertex -7 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -8 -0.4 12
vertex -7 0 12
vertex -8 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -0.4 7.07
vertex -8 -0.4 7.07
vertex -8 0 7.07
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -7 -0.4 7.07
vertex -8 0 7.07
vertex -7 0 7.07
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -0.4 7.07
vertex -8 -0.4 12
vertex -8 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -8 -0.4 7.07
vertex -8 0 12
vertex -8 0 7.07
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -0.4 12
vertex -7 -0.4 7.07
vertex -7 0 7.07
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -7 -0.4 12
vertex -7 0 7.07
vertex -7 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -0.4 2.84
vertex -7 -0.4 -12
vertex -6 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -0.4 2.84
vertex -6 -0.4 -12
vertex -6 -0.4 2.84
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 0 2.84
vertex -6 0 2.84
vertex -6 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 0 2.84
vertex -6 0 -12
vertex -7 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -0.4 2.84
vertex -6 -0.4 2.84
vertex -6 0 2.84
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -0.4 2.84
vertex -6 0 2.84
vertex -7 0 2.84
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -0.4 -12
vertex -7 -0.4 -12
vertex -7 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -0.4 -12
vertex -7 0 -12
vertex -6 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 -0.4 -12
vertex -7 -0.4 2.84
vertex -7 0 2.84
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 -0.4 -12
vertex -7 0 2.84
vertex -7 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -0.4 2.84
vertex -6 -0.4 -12
vertex -6 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -0.4 2.84
vertex -6 0 -12
vertex -6 0 2.84
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -0.4 12
vertex -7 -0.4 7.64
vertex -6 -0.4 7.64
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -7 -0.4 12
vertex -6 -0.4 7.64
vertex -6 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 0 12
vertex -6 0 12
vertex -6 0 7.64
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -7 0 12
vertex -6 0 7.64
vertex -7 0 7.64
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -0.4 12
vertex -6 -0.4 12
vertex -6 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -7 -0.4 12
vertex -6 0 12
vertex -7 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -0.4 7.64
vertex -7 -0.4 7.64
vertex -7 0 7.64
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -0.4 7.64
vertex -7 0 7.64
vertex -6 0 7.64
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 -0.4 7.64
vertex -7 -0.4 12
vertex -7 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -7 -0.4 7.64
vertex -7 0 12
vertex -7 0 7.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -0.4 12
vertex -6 -0.4 7.64
vertex -6 0 7.64
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -6 -0.4 12
vertex -6 0 7.64
vertex -6 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -0.4 3.47
vertex -6 -0.4 -12
vertex -5 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -0.4 3.47
vertex -5 -0.4 -12
vertex -5 -0.4 3.47
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 0 3.47
vertex -5 0 3.47
vertex -5 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 0 3.47
vertex -5 0 -12
vertex -6 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -0.4 3.47
vertex -5 -0.4 3.47
vertex -5 0 3.47
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -0.4 3.47
vertex -5 0 3.47
vertex -6 0 3.47
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -0.4 -12
vertex -6 -0.4 -12
vertex -6 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -0.4 -12
vertex -6 0 -12
vertex -5 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 -0.4 -12
vertex -6 -0.4 3.47
vertex -6 0 3.47
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 -0.4 -12
vertex -6 0 3.47
vertex -6 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -0.4 3.47
vertex -5 -0.4 -12
vertex -5 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -0.4 3.47
vertex -5 0 -12
vertex -5 0 3.47
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -0.4 12
vertex -6 -0.4 8.27
vertex -5 -0.4 8.27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -6 -0.4 12
vertex -5 -0.4 8.27
vertex -5 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 0 12
vertex -5 0 12
vertex -5 0 8.27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -6 0 12
vertex -5 0 8.27
vertex -6 0 8.27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -0.4 12
vertex -5 -0.4 12
vertex -5 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -0.4 12
vertex -5 0 12
vertex -6 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -0.4 8.27
vertex -6 -0.4 8.27
vertex -6 0 8.27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -5 -0.4 8.27
vertex -6 0 8.27
vertex -5 0 8.27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 -0.4 8.27
vertex -6 -0.4 12
vertex -6 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -6 -0.4 8.27
vertex -6 0 12
vertex -6 0 8.27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -0.4 12
vertex -5 -0.4 8.27
vertex -5 0 8.27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -5 -0.4 12
vertex -5 0 8.27
vertex -5 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -0.4 4.15
vertex -5 -0.4 -12
vertex -4 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -0.4 4.15
vertex -4 -0.4 -12
vertex -4 -0.4 4.15
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 0 4.15
vertex -4 0 4.15
vertex -4 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 0 4.15
vertex -4 0 -12
vertex -5 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -0.4 4.15
vertex -4 -0.4 4.15
vertex -4 0 4.15
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -0.4 4.15
vertex -4 0 4.15
vertex -5 0 4.15
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -0.4 -12
vertex -5 -0.4 -12
vertex -5 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -0.4 -12
vertex -5 0 -12
vertex -4 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 -0.4 -12
vertex -5 -0.4 4.15
vertex -5 0 4.15
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 -0.4 -12
vertex -5 0 4.15
vertex -5 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -0.4 4.15
vertex -4 -0.4 -12
vertex -4 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -0.4 4.15
vertex -4 0 -12
vertex -4 0 4.15
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -0.4 12
vertex -5 -0.4 8.95
vertex -4 -0.4 8.95
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -5 -0.4 12
vertex -4 -0.4 8.95
vertex -4 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 0 12
vertex -4 0 12
vertex -4 0 8.95
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -5 0 12
vertex -4 0 8.95
vertex -5 0 8.95
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -0.4 12
vertex -4 -0.4 12
vertex -4 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -5 -0.4 12
vertex -4 0 12
vertex -5 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -0.4 8.95
vertex -5 -0.4 8.95
vertex -5 0 8.95
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -4 -0.4 8.95
vertex -5 0 8.95
vertex -4 0 8.95
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 -0.4 8.95
vertex -5 -0.4 12
vertex -5 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -5 -0.4 8.95
vertex -5 0 12
vertex -5 0 8.95
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -0.4 12
vertex -4 -0.4 8.95
vertex -4 0 8.95
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -4 -0.4 12
vertex -4 0 8.95
vertex -4 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -0.4 4.87
vertex -4 -0.4 -12
vertex -3 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -0.4 4.87
vertex -3 -0.4 -12
vertex -3 -0.4 4.87
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 0 4.87
vertex -3 0 4.87
vertex -3 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 0 4.87
vertex -3 0 -12
vertex -4 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -0.4 4.87
vertex -3 -0.4 4.87
vertex -3 0 4.87
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -0.4 4.87
vertex -3 0 4.87
vertex -4 0 4.87
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -0.4 -12
vertex -4 -0.4 -12
vertex -4 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -0.4 -12
vertex -4 0 -12
vertex -3 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 -0.4 -12
vertex -4 -0.4 4.87
vertex -4 0 4.87
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 -0.4 -12
vertex -4 0 4.87
vertex -4 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -0.4 4.87
vertex -3 -0.4 -12
vertex -3 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -0.4 4.87
vertex -3 0 -12
vertex -3 0 4.87
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -0.4 12
vertex -4 -0.4 9.67
vertex -3 -0.4 9.67
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -4 -0.4 12
vertex -3 -0.4 9.67
vertex -3 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 0 12
vertex -3 0 12
vertex -3 0 9.67
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -4 0 12
vertex -3 0 9.67
vertex -4 0 9.67
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -0.4 12
vertex -3 -0.4 12
vertex -3 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -4 -0.4 12
vertex -3 0 12
vertex -4 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -0.4 9.67
vertex -4 -0.4 9.67
vertex -4 0 9.67
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -3 -0.4 9.67
vertex -4 0 9.67
vertex -3 0 9.67
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 -0.4 9.67
vertex -4 -0.4 12
vertex -4 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -4 -0.4 9.67
vertex -4 0 12
vertex -4 0 9.67
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -0.4 12
vertex -3 -0.4 9.67
vertex -3 0 9.67
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -3 -0.4 12
vertex -3 0 9.67
vertex -3 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -0.4 5.63
vertex -3 -0.4 -12
vertex -2 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -0.4 5.63
vertex -2 -0.4 -12
vertex -2 -0.4 5.63
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 0 5.63
vertex -2 0 5.63
vertex -2 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 0 5.63
vertex -2 0 -12
vertex -3 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -0.4 5.63
vertex -2 -0.4 5.63
vertex -2 0 5.63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -0.4 5.63
vertex -2 0 5.63
vertex -3 0 5.63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -0.4 -12
vertex -3 -0.4 -12
vertex -3 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -0.4 -12
vertex -3 0 -12
vertex -2 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 -0.4 -12
vertex -3 -0.4 5.63
vertex -3 0 5.63
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 -0.4 -12
vertex -3 0 5.63
vertex -3 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -0.4 5.63
vertex -2 -0.4 -12
vertex -2 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -0.4 5.63
vertex -2 0 -12
vertex -2 0 5.63
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -0.4 12
vertex -3 -0.4 10.43
vertex -2 -0.4 10.43
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -3 -0.4 12
vertex -2 -0.4 10.43
vertex -2 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 0 12
vertex -2 0 12
vertex -2 0 10.43
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -3 0 12
vertex -2 0 10.43
vertex -3 0 10.43
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -0.4 12
vertex -2 -0.4 12
vertex -2 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -3 -0.4 12
vertex -2 0 12
vertex -3 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -0.4 10.43
vertex -3 -0.4 10.43
vertex -3 0 10.43
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -0.4 10.43
vertex -3 0 10.43
vertex -2 0 10.43
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 -0.4 10.43
vertex -3 -0.4 12
vertex -3 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -3 -0.4 10.43
vertex -3 0 12
vertex -3 0 10.43
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -0.4 12
vertex -2 -0.4 10.43
vertex -2 0 10.43
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -2 -0.4 12
vertex -2 0 10.43
vertex -2 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -0.4 6.41
vertex -2 -0.4 -12
vertex -1 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -0.4 6.41
vertex -1 -0.4 -12
vertex -1 -0.4 6.41
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 0 6.41
vertex -1 0 6.41
vertex -1 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 0 6.41
vertex -1 0 -12
vertex -2 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -0.4 6.41
vertex -1 -0.4 6.41
vertex -1 0 6.41
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -0.4 6.41
vertex -1 0 6.41
vertex -2 0 6.41
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1 -0.4 -12
vertex -2 -0.4 -12
vertex -2 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1 -0.4 -12
vertex -2 0 -12
vertex -1 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 -0.4 -12
vertex -2 -0.4 6.41
vertex -2 0 6.41
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 -0.4 -12
vertex -2 0 6.41
vertex -2 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -0.4 6.41
vertex -1 -0.4 -12
vertex -1 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -0.4 6.41
vertex -1 0 -12
vertex -1 0 6.41
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -0.4 12
vertex -2 -0.4 11.21
vertex -1 -0.4 11.21
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -0.4 12
vertex -1 -0.4 11.21
vertex -1 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 0 12
vertex -1 0 12
vertex -1 0 11.21
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -2 0 12
vertex -1 0 11.21
vertex -2 0 11.21
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -0.4 12
vertex -1 -0.4 12
vertex -1 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -0.4 12
vertex -1 0 12
vertex -2 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1 -0.4 11.21
vertex -2 -0.4 11.21
vertex -2 0 11.21
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -1 -0.4 11.21
vertex -2 0 11.21
vertex -1 0 11.21
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 -0.4 11.21
vertex -2 -0.4 12
vertex -2 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 -0.4 11.21
vertex -2 0 12
vertex -2 0 11.21
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -0.4 12
vertex -1 -0.4 11.21
vertex -1 0 11.21
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -1 -0.4 12
vertex -1 0 11.21
vertex -1 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1 -0.4 7.2
vertex -1 -0.4 -12
vertex 0 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -1 -0.4 7.2
vertex 0 -0.4 -12
vertex 0 -0.4 7.2
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1 0 7.2
vertex 0 0 7.2
vertex 0 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -1 0 7.2
vertex 0 0 -12
vertex -1 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1 -0.4 7.2
vertex 0 -0.4 7.2
vertex 0 0 7.2
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -1 -0.4 7.2
vertex 0 0 7.2
vertex -1 0 7.2
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -0.4 -12
vertex -1 -0.4 -12
vertex -1 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 -0.4 -12
vertex -1 0 -12
vertex 0 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1 -0.4 -12
vertex -1 -0.4 7.2
vertex -1 0 7.2
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -1 -0.4 -12
vertex -1 0 7.2
vertex -1 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 0 -0.4 7.2
vertex 0 -0.4 -12
vertex 0 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 0 -0.4 7.2
vertex 0 0 -12
vertex 0 0 7.2
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -0.4 8
vertex 0 -0.4 -12
vertex 1 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 -0.4 8
vertex 1 -0.4 -12
vertex 1 -0.4 8
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 0 8
vertex 1 0 8
vertex 1 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 0 0 8
vertex 1 0 -12
vertex 0 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -0.4 8
vertex 1 -0.4 8
vertex 1 0 8
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 -0.4 8
vertex 1 0 8
vertex 0 0 8
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 -0.4 -12
vertex 0 -0.4 -12
vertex 0 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 1 -0.4 -12
vertex 0 0 -12
vertex 1 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -0.4 -12
vertex 0 -0.4 8
vertex 0 0 8
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 -0.4 -12
vertex 0 0 8
vertex 0 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 -0.4 8
vertex 1 -0.4 -12
vertex 1 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 1 -0.4 8
vertex 1 0 -12
vertex 1 0 8
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -0.4 8.79
vertex 1 -0.4 -12
vertex 2 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 1 -0.4 8.79
vertex 2 -0.4 -12
vertex 2 -0.4 8.79
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 0 8.79
vertex 2 0 8.79
vertex 2 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 1 0 8.79
vertex 2 0 -12
vertex 1 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -0.4 8.79
vertex 2 -0.4 8.79
vertex 2 0 8.79
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 1 -0.4 8.79
vertex 2 0 8.79
vertex 1 0 8.79
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -0.4 -12
vertex 1 -0.4 -12
vertex 1 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -0.4 -12
vertex 1 0 -12
vertex 2 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -0.4 -12
vertex 1 -0.4 8.79
vertex 1 0 8.79
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 1 -0.4 -12
vertex 1 0 8.79
vertex 1 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -0.4 8.79
vertex 2 -0.4 -12
vertex 2 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 2 -0.4 8.79
vertex 2 0 -12
vertex 2 0 8.79
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -0.4 9.57
vertex 2 -0.4 -12
vertex 3 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 2 -0.4 9.57
vertex 3 -0.4 -12
vertex 3 -0.4 9.57
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 0 9.57
vertex 3 0 9.57
vertex 3 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 2 0 9.57
vertex 3 0 -12
vertex 2 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -0.4 9.57
vertex 3 -0.4 9.57
vertex 3 0 9.57
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -0.4 9.57
vertex 3 0 9.57
vertex 2 0 9.57
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 -0.4 -12
vertex 2 -0.4 -12
vertex 2 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 3 -0.4 -12
vertex 2 0 -12
vertex 3 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -0.4 -12
vertex 2 -0.4 9.57
vertex 2 0 9.57
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 2 -0.4 -12
vertex 2 0 9.57
vertex 2 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 -0.4 9.57
vertex 3 -0.4 -12
vertex 3 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 3 -0.4 9.57
vertex 3 0 -12
vertex 3 0 9.57
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 -0.4 10.33
vertex 3 -0.4 -12
vertex 4 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 3 -0.4 10.33
vertex 4 -0.4 -12
vertex 4 -0.4 10.33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 0 10.33
vertex 4 0 10.33
vertex 4 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 3 0 10.33
vertex 4 0 -12
vertex 3 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 -0.4 10.33
vertex 4 -0.4 10.33
vertex 4 0 10.33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 3 -0.4 10.33
vertex 4 0 10.33
vertex 3 0 10.33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 -0.4 -12
vertex 3 -0.4 -12
vertex 3 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 4 -0.4 -12
vertex 3 0 -12
vertex 4 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 -0.4 -12
vertex 3 -0.4 10.33
vertex 3 0 10.33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 3 -0.4 -12
vertex 3 0 10.33
vertex 3 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 -0.4 10.33
vertex 4 -0.4 -12
vertex 4 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 4 -0.4 10.33
vertex 4 0 -12
vertex 4 0 10.33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 -0.4 11.05
vertex 4 -0.4 -12
vertex 5 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 4 -0.4 11.05
vertex 5 -0.4 -12
vertex 5 -0.4 11.05
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 0 11.05
vertex 5 0 11.05
vertex 5 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 4 0 11.05
vertex 5 0 -12
vertex 4 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 -0.4 11.05
vertex 5 -0.4 11.05
vertex 5 0 11.05
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 4 -0.4 11.05
vertex 5 0 11.05
vertex 4 0 11.05
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 -0.4 -12
vertex 4 -0.4 -12
vertex 4 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 5 -0.4 -12
vertex 4 0 -12
vertex 5 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 -0.4 -12
vertex 4 -0.4 11.05
vertex 4 0 11.05
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 4 -0.4 -12
vertex 4 0 11.05
vertex 4 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 -0.4 11.05
vertex 5 -0.4 -12
vertex 5 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 5 -0.4 11.05
vertex 5 0 -12
vertex 5 0 11.05
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 -0.4 11.73
vertex 5 -0.4 -12
vertex 6 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 5 -0.4 11.73
vertex 6 -0.4 -12
vertex 6 -0.4 11.73
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 0 11.73
vertex 6 0 11.73
vertex 6 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 5 0 11.73
vertex 6 0 -12
vertex 5 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 -0.4 11.73
vertex 6 -0.4 11.73
vertex 6 0 11.73
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 5 -0.4 11.73
vertex 6 0 11.73
vertex 5 0 11.73
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -0.4 -12
vertex 5 -0.4 -12
vertex 5 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -0.4 -12
vertex 5 0 -12
vertex 6 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 -0.4 -12
vertex 5 -0.4 11.73
vertex 5 0 11.73
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 5 -0.4 -12
vertex 5 0 11.73
vertex 5 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 -0.4 11.73
vertex 6 -0.4 -12
vertex 6 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 6 -0.4 11.73
vertex 6 0 -12
vertex 6 0 11.73
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 -0.4 12
vertex 6 -0.4 -12
vertex 7 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 6 -0.4 12
vertex 7 -0.4 -12
vertex 7 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 0 12
vertex 7 0 12
vertex 7 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 6 0 12
vertex 7 0 -12
vertex 6 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -0.4 12
vertex 7 -0.4 12
vertex 7 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -0.4 12
vertex 7 0 12
vertex 6 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 -0.4 -12
vertex 6 -0.4 -12
vertex 6 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 7 -0.4 -12
vertex 6 0 -12
vertex 7 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 -0.4 -12
vertex 6 -0.4 12
vertex 6 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 6 -0.4 -12
vertex 6 0 12
vertex 6 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 -0.4 12
vertex 7 -0.4 -12
vertex 7 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 7 -0.4 12
vertex 7 0 -12
vertex 7 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 -0.4 12
vertex 7 -0.4 -12
vertex 8 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 7 -0.4 12
vertex 8 -0.4 -12
vertex 8 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 0 12
vertex 8 0 12
vertex 8 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 7 0 12
vertex 8 0 -12
vertex 7 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 -0.4 12
vertex 8 -0.4 12
vertex 8 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 7 -0.4 12
vertex 8 0 12
vertex 7 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 -0.4 -12
vertex 7 -0.4 -12
vertex 7 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 8 -0.4 -12
vertex 7 0 -12
vertex 8 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 -0.4 -12
vertex 7 -0.4 12
vertex 7 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 7 -0.4 -12
vertex 7 0 12
vertex 7 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 -0.4 12
vertex 8 -0.4 -12
vertex 8 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 8 -0.4 12
vertex 8 0 -12
vertex 8 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -0.4 12
vertex 8 -0.4 -12
vertex 9 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 8 -0.4 12
vertex 9 -0.4 -12
vertex 9 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 0 12
vertex 9 0 12
vertex 9 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 8 0 12
vertex 9 0 -12
vertex 8 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -0.4 12
vertex 9 -0.4 12
vertex 9 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 8 -0.4 12
vertex 9 0 12
vertex 8 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 -0.4 -12
vertex 8 -0.4 -12
vertex 8 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 9 -0.4 -12
vertex 8 0 -12
vertex 9 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 -0.4 -12
vertex 8 -0.4 12
vertex 8 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 8 -0.4 -12
vertex 8 0 12
vertex 8 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 -0.4 12
vertex 9 -0.4 -12
vertex 9 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 9 -0.4 12
vertex 9 0 -12
vertex 9 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 -0.4 12
vertex 9 -0.4 -12
vertex 10 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 9 -0.4 12
vertex 10 -0.4 -12
vertex 10 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 0 12
vertex 10 0 12
vertex 10 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 9 0 12
vertex 10 0 -12
vertex 9 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 -0.4 12
vertex 10 -0.4 12
vertex 10 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 9 -0.4 12
vertex 10 0 12
vertex 9 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -0.4 -12
vertex 9 -0.4 -12
vertex 9 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -0.4 -12
vertex 9 0 -12
vertex 10 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 -0.4 -12
vertex 9 -0.4 12
vertex 9 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 9 -0.4 -12
vertex 9 0 12
vertex 9 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 -0.4 12
vertex 10 -0.4 -12
vertex 10 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 -0.4 12
vertex 10 0 -12
vertex 10 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 -0.4 12
vertex 10 -0.4 -12
vertex 11 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 10 -0.4 12
vertex 11 -0.4 -12
vertex 11 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 0 12
vertex 11 0 12
vertex 11 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 0 12
vertex 11 0 -12
vertex 10 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -0.4 12
vertex 11 -0.4 12
vertex 11 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -0.4 12
vertex 11 0 12
vertex 10 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 -0.4 -12
vertex 10 -0.4 -12
vertex 10 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 -0.4 -12
vertex 10 0 -12
vertex 11 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 -0.4 -12
vertex 10 -0.4 12
vertex 10 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 10 -0.4 -12
vertex 10 0 12
vertex 10 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 -0.4 12
vertex 11 -0.4 -12
vertex 11 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 11 -0.4 12
vertex 11 0 -12
vertex 11 0 12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 -0.4 12
vertex 11 -0.4 -12
vertex 12 -0.4 -12
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 -0.4 12
vertex 12 -0.4 -12
vertex 12 -0.4 12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 0 12
vertex 12 0 12
vertex 12 0 -12
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 11 0 12
vertex 12 0 -12
vertex 11 0 -12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 -0.4 12
vertex 12 -0.4 12
vertex 12 0 12
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 -0.4 12
vertex 12 0 12
vertex 11 0 12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 12 -0.4 -12
vertex 11 -0.4 -12
vertex 11 0 -12
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 12 -0.4 -12
vertex 11 0 -12
vertex 12 0 -12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 -0.4 -12
vertex 11 -0.4 12
vertex 11 0 12
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 -0.4 -12
vertex 11 0 12
vertex 11 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12 -0.4 12
vertex 12 -0.4 -12
vertex 12 0 -12
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 12 -0.4 12
vertex 12 0 -12
vertex 12 0 12
endloop
endfacet
endsolid civicpulse
```

## Demo reports on a map

Select a marker to read the report. All of these records are made up.

```geojson
{"type":"FeatureCollection","features":[{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5886,12.9756]},"properties":{"id":"CP-1001","title":"Open manhole on a walking route","urgency":"critical","status":"pending","note":"Made-up demo record","marker-color":"#8a0f1f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5986,12.9636]},"properties":{"id":"CP-1002","title":"Streetlights out along a lane","urgency":"medium","status":"review","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6036,12.9826]},"properties":{"id":"CP-1003","title":"Water pipe burst","urgency":"high","status":"progress","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5826,12.9686]},"properties":{"id":"CP-1004","title":"Garbage pile not collected","urgency":"medium","status":"pending","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6106,12.9786]},"properties":{"id":"CP-1005","title":"Deep pothole at a junction","urgency":"medium","status":"progress","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5916,12.9596]},"properties":{"id":"CP-1006","title":"Exposed wire on a pole","urgency":"critical","status":"review","note":"Made-up demo record","marker-color":"#8a0f1f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5836,12.9866]},"properties":{"id":"CP-1007","title":"Waterlogging after rain","urgency":"high","status":"pending","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5856,12.9736]},"properties":{"id":"CP-1008","title":"Broken footpath slabs","urgency":"high","status":"resolved","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6066,12.9556]},"properties":{"id":"CP-1009","title":"Power outage every evening","urgency":"high","status":"progress","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6006,12.9806]},"properties":{"id":"CP-1010","title":"Overflowing public bin","urgency":"medium","status":"resolved","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6136,12.9656]},"properties":{"id":"CP-1011","title":"Low water pressure","urgency":"low","status":"pending","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5976,12.9896]},"properties":{"id":"CP-1012","title":"Stray cattle on the main road","urgency":"high","status":"review","note":"Made-up demo record","marker-color":"#d9480f"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6016,12.9626]},"properties":{"id":"CP-1013","title":"Damaged bus shelter","urgency":"low","status":"pending","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5796,12.9706]},"properties":{"id":"CP-1014","title":"Blocked storm drain","urgency":"medium","status":"resolved","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.6076,12.9776]},"properties":{"id":"CP-1015","title":"Faded crossing near school","urgency":"medium","status":"progress","note":"Made-up demo record","marker-color":"#bd6c2c"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5766,12.9846]},"properties":{"id":"CP-1016","title":"Lamp flickering all night","urgency":"low","status":"resolved","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5876,12.9576]},"properties":{"id":"CP-1017","title":"Construction rubble on pavement","urgency":"low","status":"pending","note":"Made-up demo record","marker-color":"#8d5a34"}},{"type":"Feature","geometry":{"type":"Point","coordinates":[77.5866,12.9856]},"properties":{"id":"CP-1018","title":"Leaking valve chamber","urgency":"medium","status":"pending","note":"Made-up demo record","marker-color":"#bd6c2c"}}]}
```

## How a report moves

```mermaid
flowchart LR
  A[Sense<br/>a resident reports] --> B[Understand<br/>keyword rules read it]
  B --> C[Prioritise<br/>a score ranks it]
  C --> D[Act<br/>status is updated]
  P([A person]) -. can overrule the urgency .-> C
```

## Run it

You need Node 24.

```bash
npm install
npm run dev
```

```bash
npm test          # routing, form validation, classifier and priority score
npm run build     # type check and build into dist/
npm run preview   # serve the build at http://localhost:4173/CivicPulse-AI/
```

## Pages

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

## Demo data

The 18 starting reports are made up. They sit on a real map of central Bengaluru, and none of those events happened. To move the demo to your own city, change `MAP_CENTER` in `src/data/seed.ts`.

The admin page has no sign-in. Anyone can open it and change the data in their own browser. Do not treat it as secure.

## Edit the content

- Landing and About text, links and feature status: `src/content.ts`. Entries marked `draft: true`, and the challenges on the About page, need your team's own words.
- Live, GitHub and video links: `links` in `src/content.ts`. An empty link shows as "Link to be added".
- Walkthrough video: replace `public/demo.mp4` and `public/demo-poster.jpg`; its text is under `demo` in `src/content.ts`.
- Gallery screenshots: put `.webp` files in `public/screens/` and set `screenshot` in `src/content.ts`.
- How reports are ranked: `priorityScore()` in `src/lib/priority.ts`.

## Connect a real backend

| Part | File | What to change |
|---|---|---|
| Storage | `src/data/store.ts` | Replace the local storage reads and writes with API calls |
| AI classification | `src/data/classify.ts` | Keep the `classify()` signature and call your service |
| Sign-in and roles | new | Check permissions on the server, not only in the page |
| Photos | `src/lib/image.ts` | Upload the shrunk image instead of storing it in the browser |

Keep API keys on the server. Anything in this website's code is public.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` tests, builds and publishes each push to `main`. In a fork, open Settings, then Pages, and set Source to **GitHub Actions**. A different repository name needs a matching `base` in `vite.config.ts` and the matching links in `src/content.ts`.

## License

The code is free to use, change and share under the [MIT license](LICENSE). The Archivo font, Leaflet and the other packages keep their own licenses, and the map tiles and data are from OpenStreetMap contributors.

<div align="center">

# 🌸 Portfolio · sokotniuk.github.io

**My personal site: a 3D field of flowers, chrome headings and a full-screen page for every project**

*One static `index.html`: no build step, no framework, hosted on GitHub Pages*

[![Live](https://img.shields.io/badge/Live-sokotniuk.github.io-111827?style=for-the-badge&logo=githubpages&logoColor=white)](https://sokotniuk.github.io)
![Three.js](https://img.shields.io/badge/Three.js-WebGL_shaders-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

<a href="https://sokotniuk.github.io"><img src="docs/hero.png" alt="Hero: a field of 22 000 flowers rendered with WebGL" width="100%"/></a>

</div>

---

## What is inside

- 🌼 **A field of flowers in WebGL.** 22 000 points drawn by one custom shader: petals, leaves, a gentle wave and a parting under the mouse. The camera follows scrolling and the cursor; flowers float up as you scroll.
- 🪞 **Chrome headings** that assemble letter by letter, with smooth scrolling (Lenis).
- 🗂 **Projects that open full screen.** A click grows the card into a page with a live scene of three screens: a typed SQL query and an evidence-driven chat for MAGNA TRACE, a maze solved in real time for the games in C, a ticking LCD clock with an alarm for the Arduino, and a Telegram chat with a moving «now» marker for the Electricity bot. Below: details, animated numbers, stack and links.
- 🎨 **Three themes**, dark, light and pink, with a smooth colour transition of the whole 3D scene.
- 🌍 **Two languages**, English and Slovak, picked from the browser and remembered.
- 📱 **Responsive and accessible:** works on phones, cards open with the keyboard, Esc and the arrow keys work in the project pages, reduced motion is respected.

<table>
<tr>
<td width="50%"><img src="docs/projects.png" alt="Project cards"/></td>
<td width="50%"><img src="docs/modal-p1.png" alt="MAGNA TRACE project page"/></td>
</tr>
<tr>
<td align="center"><sub>Project cards</sub></td>
<td align="center"><sub>A project page: MAGNA TRACE</sub></td>
</tr>
</table>

<div align="center">

<img src="docs/demo.gif" alt="Opening a project: the maze is solved live" width="80%"/>

<sub>Opening a project: the maze in the games scene is solved live</sub>

</div>

## Themes

<table>
<tr>
<td width="33%"><img src="docs/hero.png" alt="Dark theme"/></td>
<td width="33%"><img src="docs/hero-light.png" alt="Light theme"/></td>
<td width="33%"><img src="docs/hero-pink.png" alt="Pink theme"/></td>
</tr>
<tr>
<td align="center"><sub>dark</sub></td>
<td align="center"><sub>light</sub></td>
<td align="center"><sub>pink · Slovak</sub></td>
</tr>
</table>

<table>
<tr>
<td width="60%"><img src="docs/modal-p4.png" alt="Electricity bot project page"/></td>
<td width="40%" align="center"><img src="docs/mobile.png" alt="Mobile" width="70%"/></td>
</tr>
<tr>
<td align="center"><sub>Electricity bot project page</sub></td>
<td align="center"><sub>on a phone</sub></td>
</tr>
</table>

## How it is built

| Part | How |
| --- | --- |
| Flower field | `THREE.Points` with a custom vertex and fragment shader; petal shape, tint and leaves are computed per pixel |
| Themes | CSS variables per `[data-theme]`; the WebGL colours ease to the new palette every frame |
| Headings | Letters wrapped into spans and revealed with CSS transitions; words never break |
| Project pages | A FLIP animation from the card's rectangle; each scene is a small async script that loops until the page closes |
| Translations | One dictionary per language, applied to `data-i18n` elements |
| Hosting | GitHub Pages, straight from `main` |

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000. Three.js and Lenis load from a CDN.

## My projects on the site

| Project | What it is |
| --- | --- |
| [**MAGNA TRACE**](https://github.com/Sokotniuk/magna-trace) | Evidence-driven diagnostic assistant, MAGNA Hackathon Košice 2026 |
| [**Electricity bot**](https://github.com/Sokotniuk/Electricity_bot) | Telegram bot for outage schedules in every region of Ukraine, with AI search |
| [**Maze Game**](https://github.com/Sokotniuk/ncurses-maze-game) · [**Text Adventure**](https://github.com/Sokotniuk/Text-Adventure-Game) | Console games in C |
| [**Arduino Alarm Clock**](https://github.com/Sokotniuk/arduino-alarm-clock-uno) | Multifunctional alarm clock on Arduino Uno, 100/100 |

---

<div align="center">

Made by **[Nikita Sokotniuk](https://github.com/Sokotniuk)** · [pavlushenko8585@gmail.com](mailto:pavlushenko8585@gmail.com) · [Telegram](https://t.me/neki905)

</div>

# Neural Networks

A complete, offline-first web study companion to Chapters 0–8 of the Neural Networks course. It contains detailed explanations, mathematical derivations, illustrated examples, six interactive demonstrations, chapter practice questions with revealable solutions, executable Python labs, and a formula atlas.

## Open locally

Extract the ZIP archive and open **index.html** in a recent Chromium-based browser or Firefox. No network connection, server, or JavaScript framework is required to read the lessons. JavaScript enables interactive demonstrations, search, chapter progress, theme switching and copy buttons. Progress and theme are stored locally in the browser.

For a local web server (optional):

    python -m http.server 8000

Then open http://localhost:8000.

## Scope and sources

Version 1.0 covers the supplied lecture slides for Chapters 0–8 by Mohammad Chiniforoushan (Faculty of Aerospace Engineering, Space Engineering Group), with independently authored explanations and examples. The original slide PDFs remain the authoritative course references; this companion is not an official publication. It deliberately omits Chapters 9–13 until the next course edition. MathML rendering is intended for modern browsers.

## File structure

    index.html
    assets/
      style.css
      course.js
      figures/
      fonts/
    src/
      template.html
      chapters/
      make_figures.py
    labs/
      course_labs.py
      README.md
    build.mjs
    package.json
    README.md


# Neural Networks — Foundations to Adaptive Learning

A complete, offline-first web study companion to Chapters 0–8 of the Neural Networks course. It contains detailed explanations, mathematical derivations, illustrated examples, six interactive demonstrations, chapter practice questions with revealable solutions, executable Python labs, and a formula atlas.

## Open locally

Extract the ZIP archive and open **index.html** in a recent Chromium-based browser or Firefox. No network connection, server, or JavaScript framework is required to read the lessons. JavaScript enables interactive demonstrations, search, chapter progress, theme switching and copy buttons. Progress and theme are stored locally in the browser.

For a local web server (optional):

    python -m http.server 8000

Then open http://localhost:8000.

## Publish to GitHub Pages

1. Copy the full contents of this folder into your repository (including index.html and assets/).
2. Commit and push to your branch.
3. In repository Settings → Pages, select deployment from the relevant branch, root folder.
4. Open the public Pages URL once the deployment is ready.

Alternatively copy the folder into docs/ and configure Pages for the branch and /docs. The site uses relative paths, including fonts, diagrams and scripts.

## Edit or add chapters

The editable educational content is in src/chapters/00.html through 08.html, with the formula atlas in reference.html. The template is src/template.html. Use inline LaTeX with backslash-parentheses or display LaTeX with double dollar signs in those source fragments. build.mjs converts expressions to native MathML at build time and writes index.html. The generated site requires no math CDN.

To regenerate after editing, install Node.js and run:

    npm install
    npm run build

To recreate the diagrams, use Python with NumPy and Matplotlib:

    python -m pip install numpy matplotlib
    python src/make_figures.py

To export a single-file, offline HTML edition after building:

    python src/export_standalone.py ../Neural_Networks_Course_CH0-CH8.html

To smoke-test the six interactive logic handlers and local progress/theme behavior (mock DOM, not a browser visual test):

    npm test

To run the NumPy examples:

    python labs/course_labs.py

Source artifacts and local fonts are packaged for portability. The font license files are in assets/fonts/. KaTeX is only a build-time dependency; the generated HTML includes its MathML output. The original course slides and notebooks are not part of this archive.

## Scope and sources

Version 1.0 covers the supplied lecture slides for Chapters 0–8 by Mohammad Chiniforoushan (Faculty of Aerospace Engineering, Space Engineering Group), with independently authored explanations and examples. The original slide PDFs remain the authoritative course references; this companion is not an official publication. It deliberately omits Chapters 9–11 until the next course edition. MathML rendering is intended for modern browsers.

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


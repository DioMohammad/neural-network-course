# Neural Networks

[Open the interactive course](https://diomohammad.github.io/neural-network-course/)

An English and Persian self-study course with 57 illustrated lessons, worked and adjustable examples, a training playground, Python exercises and a searchable formula sheet. The lessons combine explanations, derivations, guided calculations, projects and six interactive experiments in the course itself.

## Language

Choose **فارسی** or **English** in the header. English is the default. The browser remembers the choice and shares progress between languages. Switching mid-quiz keeps the same questions and selected answers. Numeric fields accept Persian, Arabic and Latin digits. In Persian, reading order is right to left while formulas, sliders, diagrams and code keep their mathematical orientation.

The Persian interface uses locally hosted [Vazirmatn](https://github.com/rastikerdar/vazirmatn) under the [SIL Open Font License](assets/fonts/Vazirmatn-OFL.txt).

## Study path

Chapters have two to six lessons according to their topics. Chapter 8 follows the six study sessions on ADALINE, the analytical optimum, LMS, convergence, adaptive noise filtering and echo cancellation. Each lesson has three graded questions. The original calculation lessons also include two numeric questions. A chapter exam draws two questions from every lesson in that chapter. The final exam draws one question per lesson. The guided path advances at 80%. All material stays available for independent study. Retakes vary numbers and answer order. Best scores and attempt counts stay in this browser. Progress export and import move those records between devices. Scores are self-assessment data and are editable by the learner.

| Chapters | Topics |
| --- | --- |
| 0–2 | Workflow, learning paradigms, evaluation, neuron models and architectures |
| 3–4 | Classical networks, associative recall, perceptrons and separability |
| 5–8 | Linear algebra, Hebbian learning, optimization, ADALINE and LMS |
| 9–10 | Backpropagation, generalization, early stopping and regularization |
| 11 | PyTorch autograd and regression |
| 12 | Independent bridge on tensor shapes and vectorized batches |
| 13 | Convolution, pooling and image classification |

This independent companion draws on Mohammad Chiniforoushan’s Neural Networks lecture series (Faculty of Aerospace Engineering, Space Engineering Group), especially chapters 0–11 and 13. Chapter 12 is an original bridge because no corresponding lecture was supplied. Examples include an adaptation of the chapter 9 sigmoid network calculation. The site teaches the technical material in both languages and adds examples, study checks and optional projects. The interactive course runs independently from the NN.rar source archive in the repository.

## Run locally

Serve the repository with Python 3 and visit http://localhost:8000.

    python3 -m http.server 8000

The lesson pages, scores and playground work without external APIs. Running edited Python in the browser loads Pyodide 0.27.7 from jsDelivr in a worker on demand. Download scripts for offline use. The optional PyTorch examples require a local PyTorch environment. The separate labs/course_labs.py suite requires NumPy.

## Develop

- Edit index.html and assets/academy.css for the course shell, assets/lessons.js for course data, assets/lessons-fa.js for Persian content (keep IDs and the correct option in the first position), and assets/academy.js for navigation and assessment logic.
- The teaching text lives in assets/teaching-*.js. The chapter order and section assignments live in assets/curriculum.js, and the new lessons’ worked examples and assessments live in assets/topic-exercises.js. English precedes Persian in each entry. Keep lesson IDs stable for bookmarks and stored grades. Experiment views and their simulation code live in assets/experiment-markup.js and assets/experiments.js.
- Guided explanations and equations live in content/guides/. Run node scripts/typeset-guides.mjs after editing them or scripts/formula-tex.json to generate offline MathML and guide assets. The illustrated examples and diagrams are drawn in assets/session-visuals.js. The course distinguishes textbook slide calculations from supplemental worked examples.
- handbook.html forwards bookmarks from the former reader into the live course. The historical template and chapter sources remain in src/.
- Run npm test with Node and Python 3 on PATH. The tests exercise the lesson experiments, generated exams, teaching coverage, Python arithmetic and legacy lesson routes. Set PYTHON to override the Python executable.
- Keep relative asset URLs for hosting at a GitHub Pages project subpath.

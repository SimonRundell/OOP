# OOP Foundations

An interactive web course introducing **Object-Oriented Programming (OOP)** in Python to 16-19 year old Further Education students (NCFE Level 2, BTEC Level 3 and T-Level Level 3).

The course covers four core ideas, one section each:

| # | Section | Core idea |
|---|---------|-----------|
| 1 | Classes | The blueprint that describes an object |
| 2 | Instances | A real object built from a class, with its own data |
| 3 | Methods | The actions an object can perform |
| 4 | Properties | The data stored inside an object |

Each section follows the same pattern: a plain-English explanation with a real-world analogy, the same idea written in Python, a common mistake, a "Try It Yourself" task, and a 20-question multiple choice quiz with instant feedback.

## Contents

- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [How the app works](#how-the-app-works)
- [Editing the content](#editing-the-content)
- [Teaching notes](#teaching-notes)
- [Troubleshooting](#troubleshooting)
- [Licence](#licence)

## Quick start

You need [Node.js](https://nodejs.org/) (current LTS is fine) and npm.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server, usually http://localhost:5173
npm run build    # create a production build in dist/
npm run preview  # serve the production build locally
npm run lint     # check the code with Oxlint
```

There is no database and no PHP back end. The app is entirely front end, so the contents of `dist/` can be dropped onto any static web host or shared drive web server.

Built with React 19, Vite and plain JavaScript. There is no TypeScript.

## Project structure

```
OOP/
  index.html              Page shell
  vite.config.js          Vite config (React plugin only)
  public/favicon.png      Logo used in the header and as the tab icon
  src/
    main.jsx              Entry point
    App.jsx               Page switching and layout
    index.css             Global styles and colour variables
    cmFloatAd.jsx         Floating college contact banner (self contained)
    components/           Reusable pieces, each with its own CSS file
      Header, Footer, Callout, CodeBlock, Quiz
    data/
      sections.js         List of sections used by the navigation
      quizzes.js          All quiz questions (80 in total)
    pages/
      Home.jsx            Overview page
      ClassesPage.jsx     Section 1
      InstancesPage.jsx   Section 2
      MethodsPage.jsx     Section 3
      PropertiesPage.jsx  Section 4
      Pages.css           Styles shared by all pages
```

## How the app works

- **Navigation.** There is no router. `App.jsx` keeps the current page in state and swaps the component. Browser back and forward buttons and page URLs therefore do not change between sections.
- **Quizzes.** Each quiz has 20 questions. Students must answer all 20 before the Submit button is enabled. After submitting, every question shows the correct answer and an explanation. The student can retry as often as they like.
- **Progress.** The best score for each quiz is stored in the browser's `localStorage` (keys `quiz-classes`, `quiz-instances`, `quiz-methods`, `quiz-properties`). A tick appears in the navigation and the progress bar fills when a student scores **75% (15/20) or more**.
- **Result bands.** 90%+ Outstanding, 75%+ Secure Understanding, 50%+ Developing, below 50% Needs Revisiting.
- **No accounts, no tracking.** Nothing is sent anywhere. Scores live only in that browser on that machine.

## Editing the content

- **Quiz questions:** edit `src/data/quizzes.js`. Each question is `{ q, options (4), correct (index 0-3), explain }`. Keep exactly 20 per section, because the quiz header and home page both say 20.
- **Page text and code samples:** edit the relevant file in `src/pages/`. Code samples use the `CodeBlock` component, and tip boxes use `Callout` with `type` set to `analogy`, `warning` or `try`.
- **Colours and fonts:** change the CSS variables at the top of `src/index.css`.
- **Pass mark:** change `0.75` in `quizDone()` in `src/components/Header.jsx` (the Quiz result bands are in `resultBand()` in `Quiz.jsx`).
- **College banner:** `cmFloatAd.jsx` is deliberately self contained and carries its own CSS. Do not split it up.

## Teaching notes

These notes are written for staff who are new to teaching programming or new to OOP. You do not need to be a Python expert, but you should run every code sample yourself before the lesson.

### Before you start

**Prior knowledge students need**

- Variables, strings and numbers
- Functions (`def`, parameters, `return`)
- `print()` and f-strings
- Basic indentation rules in Python

If students are shaky on functions, spend a short starter on those first. Methods are just functions that live inside a class, and this is the single most common stumbling block.

**What you need**

- A computer per student with Python 3 and an editor (IDLE, Thonny or VS Code all work)
- Browser access to the course site
- Optional: a projector so you can live-code alongside the page

**Suggested timing** (one 2 hour session per section, or split as you prefer)

| Part | Time |
|------|------|
| Starter: recall and prior knowledge check | 10 min |
| Teach the abstract idea and analogy | 15 min |
| Read through the Python code together | 20 min |
| Students type and run the code, then the Try It Yourself task | 40 min |
| Quiz | 20 min |
| Review wrong answers, plenary | 15 min |

### Key vocabulary

| Term | Student-friendly meaning |
|------|--------------------------|
| Class | The blueprint or design. Not a real thing yet. |
| Object / instance | A real thing built from the blueprint. |
| Property (attribute) | A piece of data an object holds, such as a dog's name. |
| Method | An action an object can do, such as barking. |
| `__init__` | The setup method that runs automatically when an object is created. |
| `self` | "This particular object". Lets a method reach its own data. |

Note that the course uses "property" in the everyday sense of a stored piece of data. In Python the more precise word is "attribute", and `@property` is a separate, more advanced feature. Mention this if a confident student asks, but do not go down the rabbit hole.

### Section by section

The running example is a `Dog` class and a house blueprint analogy, used consistently across all four sections. Keep using the same example in your own explanations.

#### 1. Classes

- **Learning goal:** explain that a class is a design, and write a class with `__init__` and one method.
- **Key message:** writing a class does not create anything. Nothing exists until you build an object from it.
- **Analogy:** an architect's blueprint. You cannot live in a blueprint.
- **Misconceptions:** students think the class *is* the object; students forget `self`; students forget the colon or the indentation.
- **Questions to ask:** "If I run this file, what will print?" (Nothing. That surprises them.) "Why is `Dog` capitalised?"
- **Extension:** design a class on paper for something from their own life, such as a `Game`, `Phone` or `Student`.

#### 2. Instances

- **Learning goal:** create several objects from one class and show that each keeps its own data.
- **Key message:** one class, many instances, each independent.
- **Analogy:** many houses built from one blueprint.
- **Misconceptions:** students think changing one instance changes all of them; students call `Dog` without brackets or arguments; students mix up the class name and the variable name.
- **Live demo idea:** create `dog1` and `dog2`, change `dog1.age`, print both. Ask for predictions before you run it.
- **Extension:** create a list of instances and loop over it.

#### 3. Methods

- **Learning goal:** write and call methods, including ones that take parameters and return values.
- **Key message:** a method is a function that belongs to a class and uses `self` to reach its own object's data.
- **Analogy:** what the house can do, not just what it is.
- **Misconceptions:** forgetting `self` in the definition (gives a confusing "takes 0 positional arguments but 1 was given" error); forgetting to write `self.` before a property inside a method; forgetting brackets when calling (`dog.bark` instead of `dog.bark()`).
- **Tip:** deliberately show the "takes 0 positional arguments" error so students recognise it later.
- **Extension:** add a method that changes a property, such as `birthday()` that adds one to the age.

#### 4. Properties

- **Learning goal:** set, read and update properties, and understand that they belong to each object.
- **Key message:** `self.name = name` stores the value on the object. `name` on its own is just a local variable that disappears.
- **Analogy:** the details specific to one house, such as its colour and address.
- **Misconceptions:** `name = name` instead of `self.name = name`; thinking parameters and properties are the same thing.
- **Questions to ask:** "Where does the data live after `__init__` finishes?"
- **Extension:** add a default value for a parameter, then discuss what happens when it is left out.

### Suggested lesson flow

1. **Starter.** A quick recap question or short quiz on the previous section.
2. **Teach the idea first, code second.** Read the abstract section on screen, then use the analogy to talk it through. Ask students to explain it back in their own words before moving to Python.
3. **Live code.** Type the example out in front of the class rather than pasting it. Make deliberate mistakes and fix them. Students learn a lot from watching you debug.
4. **Students type it out.** Insist on typing rather than copying and pasting. It builds familiarity with syntax and indentation.
5. **Try It Yourself.** Students complete the task on the page. Circulate and look for the misconceptions listed above.
6. **Quiz.** Individually, without notes at first.
7. **Plenary.** Pick two or three questions that many students got wrong and discuss them. The explanations shown after submitting are written to support this.

### Using the quizzes

- Quizzes are formative. They are a check on understanding, not a formal assessment, and the scores are not recorded anywhere you can collect them.
- To see progress, look at the student's screen or ask them to show the tick and score.
- Scores are stored per browser. If students share machines, or use a private window, or clear browsing data, progress will be lost or shared. On shared machines, ask students to note their scores down.
- Retrying is encouraged. The 75% tick is a prompt to revisit, not a gate.
- Because there is no answer shuffling, students sitting together can copy answers. For anything that counts towards a grade, use a separate assessment.

### Differentiation and support

- **Support:** provide a partly completed class with gaps to fill. Pair weaker programmers with stronger ones. Keep the blueprint analogy visible throughout.
- **Stretch:** ask students to model a class of their own, add more methods, validate input in `__init__`, or add a `__str__` method so objects print nicely.
- **Reading load:** pages are text heavy. Consider reading aloud or using the browser's reader view for students who need it.
- **Accessibility:** the site is keyboard navigable with standard buttons. Quiz options are buttons, not images.

### Linking to your qualification

This course is an introductory unit of content. It supports the programming and software development strands of NCFE Level 2, BTEC Level 3 and T-Level Level 3 courses. Check your own specification and unit criteria and map the content yourself. The course is intended as a foundation, not as complete coverage of any single unit.

### Common error messages students will see

| Message | Likely cause |
|---------|--------------|
| `IndentationError` | Method not indented inside the class, or mixed tabs and spaces |
| `NameError: name 'Dog' is not defined` | Class defined after it is used, or typo in the name |
| `TypeError: Dog.__init__() missing 1 required positional argument` | Created an object without supplying all the arguments |
| `TypeError: bark() takes 0 positional arguments but 1 was given` | Forgot `self` in the method definition |
| `NameError: name 'name' is not defined` | Used `name` instead of `self.name` inside a method |
| `AttributeError: 'Dog' object has no attribute 'nme'` | Typo in a property name |

## Troubleshooting

- **Blank page or Vite error on start:** run `npm install` again, then `npm run dev`.
- **Port already in use:** Vite will pick the next free port. Use the URL it prints.
- **Progress ticks vanished:** the browser storage was cleared or a different browser or profile is in use.
- **Logo missing:** check that `public/favicon.png` exists.

## Licence

Released under **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International**. In short: credit the author, no commercial use, and share any adaptations under the same licence. See [LICENSE.md](LICENSE.md) and <https://creativecommons.org/licenses/by-nc-sa/4.0/>.

Author: Simon Rundell, Dept of Cybersecurity and Digital Technologies, Exeter College.

# React Product Quiz Funnel

A React and TypeScript quiz that helps customers narrow down coffee equipment packages based on their business, menu, shop, equipment preferences, and timeline.

![Product quiz showing the initial business model question and four answer choices](screenshot.png)

## How it works

I built the quiz around a set of question and page definitions rather than hard-coding the flow into individual components. Answers carry weights for three recommendation categories: Budget, High Volume, and Specialty.

Some answers change the path through the quiz. Selecting espresso, for example, introduces a follow-up question about the number of espresso offerings. Other customers skip that question entirely.

The selected answers are the single source of truth for scoring. Scores are calculated from those answers rather than maintained separately. When an answer changes, selections on branches that are no longer reachable are discarded. Going back follows the actual navigation history, and restarting clears the quiz state.

Ties are resolved in a fixed order: Budget, High Volume, then Specialty.

## Local development

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The quiz runs without a backend or external state-management library.

The application uses React 18, TypeScript, Vite, and SCSS modules.

## Source structure

```text
src/
  data/
    pages.tsx       Page order, components, and introductory copy
    questions.tsx   Questions, choices, weights, and conditional destinations
    html.tsx        Answer-specific follow-up messages
  quiz.ts           Navigation, reachable answers, scores, and recommendations
  contexts/         Quiz state and actions
  components/       Questions, progress, navigation, and results
  assets/scss/      Component styling
```

## Host website integration

The quiz mounts into an element with the ID `product-quiz-root`. The production build generates `product-quiz.js` and `product-quiz.css`.

```sh
npm run build
```

The Exit button uses the host site's `popup-toggle` class and `data-target="product-quiz-popup"` attribute. The standalone development server does not provide that popup handler or the consultation and package destinations (`/consultation`, `/budget`, `/high-volume`, and `/specialty`). Result descriptions include placeholder copy.

## Tests

```sh
npm test
npm run lint
npm run build
```

Vitest and React Testing Library cover single- and multi-select answers, keyboard interaction, both conditional paths, back navigation, discarded branch selections, restarting, score calculation, and deterministic ties.

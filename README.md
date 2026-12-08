# React Product Quiz Funnel

Choosing equipment for a coffee business isn't simply a matter of picking an espresso machine. What you serve, how you serve it, your staff's experience, and your opening timeline all factor into the decision.

I built this React and TypeScript quiz to help customers find their way to one of three equipment packages: Budget, High Volume, or Specialty.

![Product quiz showing the initial business model question and four answer choices](screenshot.png)

## Building the quiz

I wanted the questions, scoring, and navigation to be defined independently of the components that render them. That makes it possible to adjust the quiz without rewriting the interface every time a question or recommendation changes.

The quiz supports single- and multiple-choice questions, personalized follow-up messages, conditional navigation, and weighted recommendations.

### Conditional questions and scoring

Each answer carries a set of weights corresponding to the three product packages. An answer can also specify the next page, overriding the default route.

For example, the menu question includes these two choices:

```typescript
{
  id_page: 3,
  id_choice: 1,
  text: "Espresso",
  weights: [2, 2, 2],
  next_page: 4
},
{
  id_page: 3,
  id_choice: 2,
  text: "Batch Brewed Coffee",
  weights: [1, 3, 1]
}
```

Customers who select espresso are asked how many types of espresso they plan to serve. Customers who don't select it skip directly to the question about their shop.

At the end of the quiz, the weights of the selected answers are added together and the highest-scoring package is recommended. Ties favor Budget, then High Volume, then Specialty.

### Managing state

React Context holds the selected answers and navigation history. Scores are derived from the current answers rather than stored separately.

This matters when a customer goes back and changes an answer. If espresso is deselected, its follow-up question becomes unreachable and any answer to that question is discarded. Its score no longer contributes to the recommendation.

Previous follows the actual path through the quiz, and restarting clears both the selections and navigation history.

## Local development

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The application uses React 18, TypeScript, and SCSS modules. It doesn't require a backend or an external state-management library.

## Project structure

```text
src/
  data/
    pages.tsx       Page definitions and default order
    questions.tsx   Questions, choices, weights, and branch destinations
    html.tsx        Answer-specific follow-up messages
  quiz.ts           Navigation, scoring, and recommendation logic
  contexts/         Quiz state and actions
  components/       Questions, progress, navigation, and results
  assets/scss/      Component styling
```

## Website integration

The quiz was designed to run inside a host website, mounting into an element with the ID `product-quiz-root`.

```sh
npm run build
```

The production build generates `product-quiz.js` and `product-quiz.css` in `dist/`.

The Exit button uses the host's existing popup integration (`popup-toggle` and `data-target="product-quiz-popup"`). The consultation and recommended product links also point to routes supplied by the host website. These destinations and the popup handler are not implemented in the standalone application. The result descriptions contain placeholder copy.

## Testing

```sh
npm test
npm run lint
npm run build
```

The regression tests use Vitest and React Testing Library to exercise both paths through the conditional espresso question, single- and multiple-choice interactions, keyboard navigation, changes to previous answers, recommendations, ties, and restarting.

The scoring and navigation functions can also be tested independently of the rendered interface.

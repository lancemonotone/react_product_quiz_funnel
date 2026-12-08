# Product quiz to funnel customers into appropriate product bundles

The quiz asks about the customer's business, menu, shop, equipment, and timeline. Espresso opens a follow-up question. The current answers determine which of three product packages the quiz recommends. Ties prefer Budget, then High Volume, then Specialty.

![Quiz screenshot](./screenshot.png)

## Local development

Run `npm ci` and `npm run dev`. Use `npm test` to run the regression suite once, `npm run lint` to check the source, and `npm run build` to produce the host assets.

## Host website integration

The quiz mounts into `#product-quiz-root`. The Exit button exposes `popup-toggle` and `data-target="product-quiz-popup"` for the host's popup handler. The standalone app has no host popup handler. The host also supplies the consultation and package routes (`/consultation`, `/budget`, `/high-volume`, and `/specialty`). The production build keeps the `product-quiz.js` and `product-quiz.css` filenames.

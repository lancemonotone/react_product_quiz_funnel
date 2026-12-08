import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from '../App';
import { questions } from '../data/questions';
import { getRecommendation, getScores } from '../quiz';

afterEach(cleanup);

function setup() {
  const user = userEvent.setup();
  render(<App/>);
  const button = (name: RegExp) => screen.getByRole('button', { name });
  const choose = (name: RegExp) => user.click(button(name));
  const next = () => choose(/^Next/);
  const previous = () => choose(/Previous$/);
  const heading = (name: RegExp) => screen.getByRole('heading', { name });

  async function reachMenu() {
    await choose(/startup/i);
    await next();
    expect(screen.getByText(/Opening a new business/).closest("[data-quiz-focus]")).toHaveFocus();
    await next();
    expect(heading(/What will you serve/)).toHaveFocus();
  }

  return { user, button, choose, next, previous, heading, reachMenu };
}

describe('quiz flow', () => {
  it('selects and replaces one answer using native keyboard controls', async () => {
    const { user, button, next, heading } = setup();
    const startup = button(/startup/i);
    const newLocation = button(/new location/i);
    startup.focus();
    await user.keyboard(' ');
    expect(startup).toHaveAttribute('aria-pressed', 'true');
    await user.tab();
    expect(newLocation).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(startup).toHaveAttribute('aria-pressed', 'false');
    expect(newLocation).toHaveAttribute('aria-pressed', 'true');
    await next();
    expect(screen.getByText(/Congratulations on expanding/)).toBeInTheDocument();
    await next();
    expect(heading(/What will you serve/)).toHaveFocus();
  });

  it('selects and deselects multiple answers independently', async () => {
    const { button, choose, reachMenu } = setup();
    await reachMenu();
    await choose(/^Espresso$/);
    await choose(/Batch Brewed/);
    expect(button(/^Espresso$/)).toHaveAttribute('aria-pressed', 'true');
    expect(button(/Batch Brewed/)).toHaveAttribute('aria-pressed', 'true');
    await choose(/^Espresso$/);
    expect(button(/^Espresso$/)).toHaveAttribute('aria-pressed', 'false');
    expect(button(/Batch Brewed/)).toHaveAttribute('aria-pressed', 'true');
  });

  it('visits espresso and preserves its answer while the branch stays reachable', async () => {
    const { button, choose, next, previous, heading, reachMenu } = setup();
    await reachMenu();
    await choose(/^Espresso$/);
    await next();
    expect(heading(/How many types of espresso/)).toHaveFocus();
    await choose(/^1 Type$/);
    await next();
    expect(heading(/Tell us about your shop/)).toHaveFocus();
    await previous();
    expect(heading(/How many types of espresso/)).toHaveFocus();
    await previous();
    expect(heading(/What will you serve/)).toHaveFocus();
    await next();
    expect(button(/^1 Type$/)).toHaveAttribute('aria-pressed', 'true');
  });

  it('skips espresso and goes back to the actual previous page', async () => {
    const { choose, next, previous, heading, reachMenu } = setup();
    await reachMenu();
    await choose(/Batch Brewed/);
    await next();
    expect(heading(/Tell us about your shop/)).toHaveFocus();
    await previous();
    expect(heading(/What will you serve/)).toHaveFocus();
  });

  it('drops abandoned branch answers from recommendations and restarts cleanly', async () => {
    const { button, choose, next, previous, heading, reachMenu } = setup();
    await reachMenu();
    await choose(/^Espresso$/);
    await choose(/Batch Brewed/);
    await next();
    await choose(/^1 Type$/);
    await previous();
    await choose(/^Espresso$/);
    await choose(/^Espresso$/);
    await next();
    expect(button(/^1 Type$/)).toHaveAttribute('aria-pressed', 'false');
    await previous();
    await choose(/^Espresso$/);
    await next();
    await choose(/Mobile Cart/);
    await next();
    await choose(/Self-serve/);
    await next();
    await choose(/5\+ Months/);
    await next();

    expect(heading(/High Volume Package/)).toHaveFocus();
    expect(screen.getByRole('link', { name: /Shop High Volume/ })).toHaveAttribute('href', '/high-volume');
    await choose(/Go to start/);
    expect(heading(/Which business model/)).toHaveFocus();
    expect(button(/startup/i)).toHaveAttribute('aria-pressed', 'false');
    expect(document.querySelector('button[disabled]')).toHaveTextContent('Previous');
    await reachMenu();
    expect(button(/Batch Brewed/)).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('scoring', () => {
  it('sums all selected weights and returns zero for an empty selection', () => {
    const startup = [...questions[0].choices][0];
    const [espresso, batch] = questions[1].choices;
    expect(getScores(new Set([startup, espresso, batch]))).toEqual({
      budget: 5, highVolume: 8, specialty: 4,
    });
    expect(getScores(new Set())).toEqual({ budget: 0, highVolume: 0, specialty: 0 });
  });

  it('uses a fixed Budget, High Volume, Specialty precedence for ties', () => {
    expect(getRecommendation({ specialty: 5, highVolume: 5, budget: 5 })).toBe('budget');
    expect(getRecommendation({ specialty: 5, highVolume: 5, budget: 4 })).toBe('highVolume');
    expect(getRecommendation({ specialty: 6, highVolume: 5, budget: 5 })).toBe('specialty');
  });
});

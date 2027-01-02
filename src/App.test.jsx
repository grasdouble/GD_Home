import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, expect, it } from 'vitest';
import App from './App.jsx';
import projects from './projects.json';

function section(id) {
  return within(document.getElementById(id));
}

function headingNames(id) {
  return section(id).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
}

function setBrowserLanguages(languages) {
  Object.defineProperty(navigator, 'languages', { configurable: true, value: languages });
  Object.defineProperty(navigator, 'language', { configurable: true, value: languages[0] });
}

beforeEach(() => {
  localStorage.clear();
  setBrowserLanguages(['fr-CA', 'en-US']);
  const description = document.createElement('meta');
  description.name = 'description';
  document.head.append(description);
});

it('uses the first supported browser language when no preference is saved', async () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Des idées qui');
  expect(section('projets').getByText(/Interface en terminal pour découvrir/)).toBeInTheDocument();
  await waitFor(() => expect(document.documentElement).toHaveAttribute('lang', 'fr'));
  expect(document.title).toBe('Grasdouble — Sites & projets');
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', "Explorez les sites et projets web de l'organisation GitHub grasdouble.");
});

it('displays visible projects by descending index', () => {
  render(<App />);

  const expected = projects
    .filter((project) => !project.hidden)
    .sort((a, b) => b.index - a.index)
    .map((project) => project.name);
  expect(headingNames('projets')).toEqual(expected);
});

it('offers the configured highlights in order and keeps them while the list is searched', () => {
  render(<App />);
  const offered = () => within(section('highlights').getByRole('group')).getAllByRole('button').map((button) => button.textContent);
  const highlighted = ['Kitia', 'Lufa Design System', 'sebastien-lemouillour.fr'];

  expect(offered()).toEqual(highlighted);

  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'handbook' } });

  expect(headingNames('projets')).toEqual(['Handbook']);
  expect(offered()).toEqual(highlighted);
  expect(headingNames('highlights')).toEqual(['Kitia']);
});

it('offers the audience measurement window from the footer, in the current language', () => {
  render(<App />);
  const link = () => within(screen.getByRole('contentinfo')).getByRole('link');

  expect(link()).toHaveTextContent('Mesure d’audience');
  expect(link()).toHaveAttribute('data-patoune-privacy');

  fireEvent.click(screen.getByRole('button', { name: 'EN' }));

  expect(link()).toHaveTextContent('Audience measurement');
});

it('prefers a saved language and persists later user changes', async () => {
  localStorage.setItem('grasdouble-locale', 'en');
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Ideas that');
  expect(section('projets').getByText(/A terminal UI for discovering/)).toBeInTheDocument();
  await waitFor(() => expect(document.documentElement).toHaveAttribute('lang', 'en'));
  expect(document.title).toBe('Grasdouble — Websites & projects');
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', 'Explore the websites and web projects of the Grasdouble GitHub organization.');

  fireEvent.click(screen.getByRole('button', { name: 'FR' }));

  await waitFor(() => expect(document.documentElement).toHaveAttribute('lang', 'fr'));
  expect(document.title).toBe('Grasdouble — Sites & projets');
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', "Explorez les sites et projets web de l'organisation GitHub grasdouble.");
  expect(localStorage.getItem('grasdouble-locale')).toBe('fr');
  expect(section('projets').getByText(/Interface en terminal pour découvrir/)).toBeInTheDocument();
});

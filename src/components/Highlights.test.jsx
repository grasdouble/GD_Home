import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import Highlights from './Highlights.jsx';

const text = {
  highlights: 'Highlights', online: 'LIVE', github: 'ON GITHUB',
  visit: 'Visit website', view: 'View project',
  pauseHighlights: 'Pause slideshow', playHighlights: 'Resume slideshow',
};

const live = { id: 'kitia', name: 'Kitia', description: { en: 'AI tools' }, tags: ['AI'], siteUrl: 'https://kitia.example', repositoryUrl: 'https://github.com/grasdouble/Kitia' };
const repositoryOnly = { id: 'lufa', name: 'Lufa', description: { en: 'No website.' }, tags: ['CI'], siteUrl: '', repositoryUrl: 'https://github.com/grasdouble/Lufa' };

it('tracks website and repository links separately from the project list', () => {
  render(<Highlights projects={[live]} locale="en" text={text} />);

  const website = screen.getByRole('link', { name: /Visit website/ });
  expect(website).toHaveAttribute('href', 'https://kitia.example');
  expect(website).toHaveAttribute('data-analytics-link', 'kitia_highlight_website');
  const repository = screen.getByRole('link', { name: 'GitHub Kitia' });
  expect(repository).toHaveAttribute('href', 'https://github.com/grasdouble/Kitia');
  expect(repository).toHaveAttribute('data-analytics-link', 'kitia_highlight_repository');
});

it('offers a single repository link when a project has no website', () => {
  render(<Highlights projects={[repositoryOnly]} locale="en" text={text} />);

  const links = screen.getAllByRole('link');
  expect(links).toHaveLength(1);
  expect(links[0]).toHaveAttribute('href', 'https://github.com/grasdouble/Lufa');
  expect(links[0]).toHaveAttribute('data-analytics-link', 'lufa_highlight_repository');
});

it('shows the first project and switches to the one picked', () => {
  render(<Highlights projects={[live, repositoryOnly]} locale="en" text={text} />);

  expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Kitia');

  fireEvent.click(screen.getByRole('button', { name: 'Lufa' }));

  expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Lufa');
  expect(screen.getByRole('button', { name: 'Lufa' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('link').getAttribute('href')).toBe('https://github.com/grasdouble/Lufa');
});

it('advances when the progress bar completes and loops back to the first project', () => {
  render(<Highlights projects={[live, repositoryOnly]} locale="en" text={text} />);
  // jsdom has no AnimationEvent, so React listens for the prefixed event name.
  const completeProgress = (name) => fireEvent(screen.getByRole('button', { name }).querySelector('span'), new Event('webkitAnimationEnd', { bubbles: true }));

  completeProgress('Kitia');
  expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Lufa');

  completeProgress('Lufa');
  expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Kitia');
});

it('renders no section when nothing is highlighted', () => {
  const { container } = render(<Highlights projects={[]} locale="en" text={text} />);

  expect(container).toBeEmptyDOMElement();
});

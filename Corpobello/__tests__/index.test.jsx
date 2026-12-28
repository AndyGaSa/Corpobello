import { describe, test, expect, mock } from 'bun:test';
import React from 'react';
import { render, screen } from '@testing-library/react';

mock.module('next/router', () => ({
  useRouter: () => ({ pathname: '/' }),
}));
mock.module('next/dynamic', () => ({
  default: () => () => null,
}));
// Bun imports image files as paths, so next/image gets no width/height
// metadata outside the Next build; render a plain img in tests.
mock.module('next/image', () => ({
  default: ({ src, alt, className }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === 'string' ? src : src?.src} alt={alt} className={className} />
  ),
}));

const { default: Home } = await import('../pages/index');

describe('Home', () => {
  test('renders a heading', () => {
    render(<Home events={[]} prices={[]} />);
    expect(screen.getByText(/^EN CORPOBELLO$/)).toBeInTheDocument();
    expect(screen.getAllByText(/CORPOBELLO/i).length).toBeGreaterThan(0);
  });
});

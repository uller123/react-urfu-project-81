import { describe, expect, test, vi } from 'vitest';
import HexletCode from '../src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

describe('HexletCode.formFor', () => {
  test('renders an empty form with default attributes', () => {
    const configureForm = vi.fn();

    expect(HexletCode.formFor(template, {}, configureForm)).toBe(
      '<form method="post" action="#"></form>',
    );
    expect(configureForm).toHaveBeenCalledTimes(1);
  });

  test('uses the given URL as the action', () => {
    expect(HexletCode.formFor(template, { url: '/users' }, () => undefined)).toBe(
      '<form method="post" action="/users"></form>',
    );
  });

  test('uses the given method', () => {
    expect(HexletCode.formFor(template, { method: 'get' })).toBe(
      '<form method="get" action="#"></form>',
    );
  });

  test('uses the default options when called with only the template', () => {
    expect(HexletCode.formFor(template)).toBe('<form method="post" action="#"></form>');
  });
});

import { describe, expect, test } from 'vitest';
import Tag from '../src/Tag.js';

describe('Tag', () => {
  test.each([
    ['br', {}, '<br>'],
    ['img', { src: 'path/to/image' }, '<img src="path/to/image">'],
    ['input', { type: 'submit', value: 'Save' }, '<input type="submit" value="Save">'],
    ['HR', {}, '<HR>'],
  ] as const)('renders %s as a void element', (name, attributes, expected) => {
    expect(new Tag(name, attributes).toString()).toBe(expected);
  });

  test('renders an empty paired element', () => {
    expect(new Tag('div').toString()).toBe('<div></div>');
  });

  test('renders a label with text', () => {
    expect(new Tag('label', {}, 'Email').toString()).toBe('<label>Email</label>');
  });

  test('renders a label with a for attribute', () => {
    expect(new Tag('label', { for: 'email' }, 'Email').toString()).toBe(
      '<label for="email">Email</label>',
    );
  });

  test('renders numeric attributes', () => {
    expect(new Tag('textarea', { cols: 20, rows: 40 }, 'hexlet').toString()).toBe(
      '<textarea cols="20" rows="40">hexlet</textarea>',
    );
  });

  test('escapes ampersands and quotes in attribute values', () => {
    expect(new Tag('input', { value: 'A & "B"' }).toString()).toBe(
      '<input value="A &amp; &quot;B&quot;">',
    );
  });

  test('renders nested markup', () => {
    const input = new Tag('input', { name: 'email' });

    expect(new Tag('form', {}, input.toString()).toString()).toBe(
      '<form><input name="email"></form>',
    );
  });
});

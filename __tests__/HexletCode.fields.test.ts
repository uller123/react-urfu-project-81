import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import HexletCode from '../src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

function readFixture(name: string): string {
  const file = new URL(`../__fixtures__/${name}.html`, import.meta.url);
  return readFileSync(file, 'utf8').trim().replace(/>\s+</g, '><');
}

describe('HexletCode.formFor fields', () => {
  test('renders selected fields in the order they are added', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
    });

    expect(form).toBe(readFixture('form-with-fields'));
  });

  test('adds custom input attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', { class: 'user-input' });
      f.input('job');
    });

    expect(form).toBe(readFixture('form-with-attributes'));
  });

  test('lets callers override the default textarea dimensions', () => {
    const form = HexletCode.formFor(template, { url: '#' }, (f) => {
      f.input('job', { as: 'textarea', rows: 50, cols: 50 });
    });

    expect(form).toBe(readFixture('form-with-textarea-dimensions'));
  });

  test('throws when a requested field is missing from the template', () => {
    expect(() =>
      HexletCode.formFor(template, { url: '/users' }, (f) => {
        f.input('name');
        f.input('job', { as: 'textarea' });
        f.input('age');
      }),
    ).toThrow(new Error("Field 'age' does not exist in the template."));
  });

  test('rejects properties inherited from the prototype', () => {
    expect(() => HexletCode.formFor(template, {}, (f) => f.input('toString'))).toThrow(
      new Error("Field 'toString' does not exist in the template."),
    );
  });

  test('escapes HTML characters in textarea content', () => {
    const form = HexletCode.formFor({ job: 'A & </textarea>' }, {}, (f) => {
      f.input('job', { as: 'textarea' });
    });

    expect(form).toContain(
      '<textarea cols="20" rows="40" name="job">A &amp; &lt;/textarea&gt;</textarea>',
    );
  });

  test('renders zero and false and leaves an undefined value empty', () => {
    const form = HexletCode.formFor({ age: 0, active: false, city: undefined }, {}, (f) => {
      f.input('age');
      f.input('active');
      f.input('city');
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<input name="age" type="text" value="0">' +
        '<input name="active" type="text" value="false">' +
        '<input name="city" type="text" value="">' +
        '</form>',
    );
  });
});

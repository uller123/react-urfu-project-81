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

  test('adds a submit control with the default caption', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
      f.submit();
    });

    expect(form).toBe(readFixture('form-with-submit'));
  });

  test('uses the supplied submit caption', () => {
    const form = HexletCode.formFor(template, {}, (f) => f.submit('Wow'));

    expect(form).toBe('<form method="post" action="#"><input type="submit" value="Wow"></form>');
  });

  test('points the label to the supplied id', () => {
    const form = HexletCode.formFor(template, {}, (f) => f.input('name', { id: 'user-name' }));

    expect(form).toContain('<label for="user-name">Name</label>');
  });

  test('uses the rendered name in the label when no id is supplied', () => {
    const form = HexletCode.formFor(template, {}, (f) => f.input('job', { name: 'occupation' }));

    expect(form).toContain('<label for="occupation">Job</label>');
  });

  test('uses the supplied label text and HTML attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', {
        label: 'User',
        labelHtml: { class: 'form-label', id: 'name-label' },
      });
      f.submit('Ok');
    });

    expect(form).toBe(readFixture('form-with-label-attributes'));
  });

  test('escapes a custom label and omits undefined input attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', { label: '<User>', placeholder: undefined, minlength: 2 });
    });

    expect(form).toBe(
      '<form method="post" action="#">' +
        '<label for="name">&lt;User&gt;</label>' +
        '<input name="name" type="text" value="rob" minlength="2">' +
        '</form>',
    );
  });

  test('escapes HTML characters in label text', () => {
    const form = HexletCode.formFor({ 'project<name>': 'hexlet' }, {}, (f) =>
      f.input('project<name>'),
    );

    expect(form).toContain('>Project&lt;name&gt;</label>');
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
      '<form method="post" action="#">' +
        '<label for="age">Age</label>' +
        '<input name="age" type="text" value="0">' +
        '<label for="active">Active</label>' +
        '<input name="active" type="text" value="false">' +
        '<label for="city">City</label>' +
        '<input name="city" type="text" value="">' +
        '</form>',
    );
  });
});

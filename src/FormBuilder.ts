import Tag from './Tag.js';

type InputOptions = Record<string, string | number> & {
  as?: 'input' | 'textarea';
};

export default class FormBuilder<T extends object> {
  private readonly fields: Tag[] = [];

  constructor(private readonly template: T) {}

  input(name: string, { as = 'input', ...attributes }: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String(this.template[name as keyof T] ?? '');

    if (as === 'textarea') {
      const content = value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
      this.fields.push(new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, content));
    } else {
      this.fields.push(new Tag('input', { name, type: 'text', value, ...attributes }));
    }
  }

  renderFields(): string {
    return this.fields.map((field) => field.toString()).join('');
  }
}

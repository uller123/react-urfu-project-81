import Tag from './Tag.js';

type Attributes = Record<string, string | number>;

type InputOptions = Attributes & {
  as?: 'input' | 'textarea';
};

type InputField = Readonly<{
  kind: 'input' | 'textarea';
  name: string;
  value: string;
  attributes: Readonly<Attributes>;
}>;

type SubmitField = Readonly<{
  kind: 'submit';
  value: string;
}>;

function escapeText(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderField(field: InputField | SubmitField): string {
  const { kind, value } = field;

  if (kind === 'submit') {
    return new Tag('input', { type: 'submit', value }).toString();
  }

  const { name, attributes } = field;
  const labelText = escapeText(name.charAt(0).toUpperCase() + name.slice(1));
  const label = new Tag('label', { for: attributes.id ?? attributes.name ?? name }, labelText);
  const control =
    kind === 'textarea'
      ? new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, escapeText(value))
      : new Tag('input', { name, type: 'text', value, ...attributes });

  return label.toString() + control.toString();
}

export default class FormBuilder<T extends object> {
  private fields: readonly (InputField | SubmitField)[] = [];

  constructor(private readonly template: Readonly<T>) {}

  input(name: string, { as = 'input', ...attributes }: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String(this.template[name as keyof T] ?? '');
    this.fields = this.fields.concat({ kind: as, name, value, attributes });
  }

  submit(value = 'Save'): void {
    this.fields = this.fields.concat({ kind: 'submit', value });
  }

  renderFields(): string {
    return this.fields.map(renderField).join('');
  }
}

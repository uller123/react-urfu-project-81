import Tag from './Tag.js';

type Attributes = Record<string, string | number>;

type InputOptions = {
  as?: 'input' | 'textarea';
  label?: string;
  labelHtml?: Readonly<Attributes>;
  [attribute: string]: string | number | Readonly<Attributes> | undefined;
};

type InputField = Readonly<{
  kind: 'input' | 'textarea';
  name: string;
  value: string;
  attributes: Readonly<Attributes>;
  label?: string;
  labelAttributes: Readonly<Attributes>;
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

  const { name, attributes, label, labelAttributes } = field;
  const labelText = label ?? name.charAt(0).toUpperCase() + name.slice(1);
  const labelTag = new Tag(
    'label',
    { for: attributes.id ?? attributes.name ?? name, ...labelAttributes },
    escapeText(labelText),
  );
  const control =
    kind === 'textarea'
      ? new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, escapeText(value))
      : new Tag('input', { name, type: 'text', value, ...attributes });

  return labelTag.toString() + control.toString();
}

export default class FormBuilder<T extends object> {
  private fields: readonly (InputField | SubmitField)[] = [];

  constructor(private readonly template: Readonly<T>) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { as = 'input', label, labelHtml, ...inputAttributes } = options;
    const value = String(this.template[name as keyof T] ?? '');
    const attributes = Object.fromEntries(
      Object.entries(inputAttributes).filter(
        (entry): entry is [string, string | number] =>
          typeof entry[1] === 'string' || typeof entry[1] === 'number',
      ),
    );
    this.fields = this.fields.concat({
      kind: as,
      name,
      value,
      attributes,
      label,
      labelAttributes: { ...labelHtml },
    });
  }

  submit(value = 'Save'): void {
    this.fields = this.fields.concat({ kind: 'submit', value });
  }

  renderFields(): string {
    return this.fields.map(renderField).join('');
  }
}

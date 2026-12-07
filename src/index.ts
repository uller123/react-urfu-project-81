import FormBuilder from './FormBuilder.js';
import Tag from './Tag.js';

type FormOptions = {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor<T extends object>(
    template: T,
    { url = '#', method = 'post' }: FormOptions = {},
    configureForm?: (form: FormBuilder<T>) => void,
  ): string {
    const form = new FormBuilder<T>(template);
    configureForm?.(form);

    return new Tag('form', { method, action: url }, form.renderFields()).toString();
  }
}

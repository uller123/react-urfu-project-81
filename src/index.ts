import Tag from './Tag.js';

type FormOptions = {
  url?: string;
  method?: string;
};

export default class HexletCode {
  static formFor(
    _template: object,
    { url = '#', method = 'post' }: FormOptions = {},
    configureForm?: (form: object) => void,
  ): string {
    configureForm?.({});

    return new Tag('form', { action: url, method }).toString();
  }
}

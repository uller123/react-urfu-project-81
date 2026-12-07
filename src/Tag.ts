const voidTags = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
]);

export default class Tag {
  constructor(
    private readonly name: string,
    private readonly attributes: Readonly<Record<string, string | number>> = {},
    private readonly content = '',
  ) {}

  toString(): string {
    const attributes = Object.entries(this.attributes)
      .map(([name, value]) => {
        const escapedValue = String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;');
        return ` ${name}="${escapedValue}"`;
      })
      .join('');
    const openingTag = `<${this.name}${attributes}>`;

    if (voidTags.has(this.name.toLowerCase())) {
      return openingTag;
    }

    return `${openingTag}${this.content}</${this.name}>`;
  }
}

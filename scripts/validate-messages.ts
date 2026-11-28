import { parse, TYPE } from '@formatjs/icu-messageformat-parser';
import type { MessageFormatElement } from '@formatjs/icu-messageformat-parser';

export function messageArguments(message: string, locale: string) {
  const argumentsByType = new Set<string>();

  function visit(elements: MessageFormatElement[]) {
    for (const element of elements) {
      if (element.type === TYPE.literal || element.type === TYPE.pound) continue;
      argumentsByType.add(element.value + ':' + element.type);
      if (element.type === TYPE.tag) visit(element.children);
      if (element.type === TYPE.plural) {
        const needed = new Intl.PluralRules(locale, { type: element.pluralType }).resolvedOptions()
          .pluralCategories;
        for (const category of needed) {
          if (!Object.hasOwn(element.options, category)) {
            throw new Error(
              'Missing ' + locale + ' plural category ' + category + ' for ' + element.value,
            );
          }
        }
      }
      if (element.type === TYPE.plural || element.type === TYPE.select) {
        for (const option of Object.values(element.options)) visit(option.value);
      }
    }
  }

  visit(parse(message, { requiresOtherClause: true }));
  return [...argumentsByType].sort();
}

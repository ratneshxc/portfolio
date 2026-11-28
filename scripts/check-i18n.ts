import { deepEqual, equal } from 'node:assert/strict';
import { localeCodes, messages } from '../src/i18n/locales';
import { messageArguments } from './validate-messages';

const keys = Object.keys(messages.en).sort();
for (const code of localeCodes) {
  deepEqual(Object.keys(messages[code]).sort(), keys, 'Translation keys differ for ' + code);
  equal(typeof messages[code]._meta.reviewed, 'boolean');
  for (const key of keys) {
    if (key === '_meta') continue;
    const id = key as Exclude<keyof typeof messages.en, '_meta'>;
    try {
      const value = messages[code][id];
      if (typeof value !== 'string' || !value.trim()) throw new Error('Empty translation');
      deepEqual(
        messageArguments(value, code),
        messageArguments(messages.en[id], 'en'),
        'Translation arguments differ',
      );
    } catch (error) {
      throw new Error(code + '/' + key + ': ' + String(error), { cause: error });
    }
  }
}

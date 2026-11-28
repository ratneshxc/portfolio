import { expect, it } from 'vitest';
import { messageArguments } from '../../scripts/validate-messages';

it('validates ICU syntax and all Arabic cardinal plural categories', () => {
  expect(() => messageArguments('{count, plural, one {Item} other {Items}}', 'ar')).toThrow(
    /plural category/,
  );
  expect(() => messageArguments('{count, plural, one {1 item}', 'en')).toThrow();
  expect(
    messageArguments('{count, plural, zero {0} one {1} two {2} few {#} many {#} other {#}}', 'ar'),
  ).toEqual(messageArguments('{count, plural, one {1 item} other {# items}}', 'en'));
});

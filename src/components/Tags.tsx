import type { Translate } from '../i18n/config';
import type { MessageKey } from '../i18n/locales';

export function Tags({ entries, t }: { entries: readonly string[]; t: Translate }) {
  return (
    <ul className="tags" role="list">
      {entries.map((entry) => (
        <li key={entry}>
          <bdi>{entry.startsWith('@') ? t(entry.slice(1) as MessageKey) : entry}</bdi>
        </li>
      ))}
    </ul>
  );
}

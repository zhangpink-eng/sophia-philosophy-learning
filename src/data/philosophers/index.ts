import type { Philosopher } from '../../types/philosophy';
import { ANCIENT_GREEK_PHILOSOPHERS } from './ancientGreek';
import { HELLENISTIC_ROMAN_PHILOSOPHERS } from './hellenisticRoman';
import { MEDIEVAL_PHILOSOPHERS } from './medieval';
import { EARLY_MODERN_PHILOSOPHERS } from './earlyModern';
import { ENLIGHTENMENT_IDEALISM_PHILOSOPHERS } from './enlightenmentIdealism';
import { NINETEENTH_CENTURY_PHILOSOPHERS } from './nineteenthCentury';
import { TWENTIETH_CONTEMPORARY_PHILOSOPHERS } from './twentiethContemporary';
import { CONTEMPORARY_FRONTIERS_PHILOSOPHERS } from './contemporaryFrontiers';

export const PHILOSOPHERS: Philosopher[] = [
  ...ANCIENT_GREEK_PHILOSOPHERS,
  ...HELLENISTIC_ROMAN_PHILOSOPHERS,
  ...MEDIEVAL_PHILOSOPHERS,
  ...EARLY_MODERN_PHILOSOPHERS,
  ...ENLIGHTENMENT_IDEALISM_PHILOSOPHERS,
  ...NINETEENTH_CENTURY_PHILOSOPHERS,
  ...TWENTIETH_CONTEMPORARY_PHILOSOPHERS,
  ...CONTEMPORARY_FRONTIERS_PHILOSOPHERS,
];

export const PHILOSOPHER_MAP = Object.fromEntries(
  PHILOSOPHERS.map((p) => [p.id, p]),
) as Record<string, Philosopher>;

export function getPhilosophersByEra(eraId: Philosopher['eraId']): Philosopher[] {
  return PHILOSOPHERS.filter((p) => p.eraId === eraId);
}

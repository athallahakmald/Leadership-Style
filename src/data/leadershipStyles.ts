import {LEADERSHIP_STYLES_PART_1} from './leadershipStylesPart1';
import {LEADERSHIP_STYLES_PART_2} from './leadershipStylesPart2';
import {LeadershipStyleId, LeadershipStyleModule} from '../types/leadership';

export const LEADERSHIP_STYLES: LeadershipStyleModule[] = [
  ...LEADERSHIP_STYLES_PART_1,
  ...LEADERSHIP_STYLES_PART_2,
];

export function getStyleById(id: LeadershipStyleId): LeadershipStyleModule {
  return LEADERSHIP_STYLES.find((style) => style.id === id) ?? LEADERSHIP_STYLES[0];
}

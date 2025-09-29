export interface AchievementSuggestion {
  id: string;
  label: string;
  text: string;
}

export const achievementSuggestions: AchievementSuggestion[] = [
  {
    id: 'impact',
    label: 'Quantify Impact',
    text: 'Delivered [result] by [action], increasing [metric] by [value]% within [timeframe].',
  },
  {
    id: 'leadership',
    label: 'Lead Initiatives',
    text: 'Led a cross-functional team of [team size] to [outcome], improving [metric] by [value]%.',
  },
  {
    id: 'efficiency',
    label: 'Boost Efficiency',
    text: 'Optimized [process/tool] to reduce [cost/time] by [value]% while maintaining [quality metric].',
  },
  {
    id: 'innovation',
    label: 'Ship Innovation',
    text: 'Designed and launched [feature/product], driving [metric] growth by [value]% in [timeframe].',
  },
  {
    id: 'collaboration',
    label: 'Strengthen Collaboration',
    text: 'Partnered with [stakeholder/team] to [action], resulting in [measurable outcome].',
  },
  {
    id: 'customer',
    label: 'Delight Customers',
    text: 'Resolved [customer issue] by [action], improving satisfaction scores from [baseline] to [result].',
  },
];

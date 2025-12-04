export enum QuadrantId {
  RadicalCandor = 'radical_candor',
  RuinousEmpathy = 'ruinous_empathy',
  ManipulativeInsincerity = 'manipulative_insincerity',
  ObnoxiousAggression = 'obnoxious_aggression'
}

export interface QuadrantData {
  id: QuadrantId;
  title: string;
  description: string;
  axisX: string; // Challenge Directly
  axisY: string; // Care Personally
  color: string;
  textColor: string;
  icon: string;
  advice: string;
}

export interface Question {
  id: number;
  text: string;
  axis: 'care' | 'challenge';
}

export interface StatData {
  name: string;
  value: number;
  label?: string;
}
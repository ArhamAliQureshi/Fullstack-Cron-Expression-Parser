export interface CronParseResult {
  minutes: number[];
  hours: number[];
  days_of_month: number[];
  months: number[];
  days_of_week: number[];
  command: string;
}


declare module '@google/genai';


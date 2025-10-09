export type ParseResponse = {
  minutes: number[];
  hours: number[];
  days_of_month: number[];
  months: number[];
  days_of_week: number[];
  command: string;
  explanation?: string;
};

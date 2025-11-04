import { BadRequestException, Injectable } from '@nestjs/common';
import { CronParseResult } from './types';
import { GoogleGenAIService } from './genai/google-genai.service';

@Injectable()
export class AppService {
  constructor(private readonly genai: GoogleGenAIService) {}
  
  getHealth(): { status: string; timestamp: string } {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
    };
  }

  parseCronExpression(expression: string): CronParseResult {
    // Validate input
    if (!expression || typeof expression !== 'string') {
      throw new BadRequestException('Expression must be a non-empty string');
    }

    // Basic format validation
    const cronRegex = /^[\d\s\*\/\-\,]+/;
    if (!cronRegex.test(expression)) {
      throw new BadRequestException('Invalid cron expression format');
    }

    const parts = expression.trim().split(/\s+/);
    if (parts.length < 6) {
      throw new BadRequestException('Invalid cron: expected 6 space-separated parts');
    }

    const [minField, hourField, domField, monField, dowField, ...cmdParts] = parts;
    const command = cmdParts.join(' ');

    const expandField = (field: string, min: number, max: number): number[] => {
      if (field === '*') {
        const all: number[] = [];
        for (let i = min; i <= max; i++) all.push(i);
        return all;
      }

      const resultSet = new Set<number>();

      const addRange = (start: number, end: number, step: number) => {
        for (let v = start; v <= end; v += step) {
          if (v < min || v > max) continue;
          resultSet.add(v);
        }
      };

      const segments = field.split(',');
      for (const segment of segments) {
        const [rangePart, stepPart] = segment.split('/');
        const step = stepPart ? parseInt(stepPart, 10) : 1;

        if (rangePart === '*') {
          addRange(min, max, step);
          continue;
        }

        const rangeMatch = rangePart.match(/^(\d+)(?:-(\d+))?$/);
        if (!rangeMatch) {
          throw new BadRequestException(`Invalid cron segment: ${segment}`);
        }
        const start = parseInt(rangeMatch[1], 10);
        const end = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : start;
        if (isNaN(start) || isNaN(end) || start > end) {
          throw new BadRequestException(`Invalid range in segment: ${segment}`);
        }
        addRange(start, end, step);
      }

      return Array.from(resultSet).sort((a, b) => a - b);
    };

    const minutes = expandField(minField, 0, 59);
    const hours = expandField(hourField, 0, 23);
    const days_of_month = expandField(domField, 1, 31);
    const months = expandField(monField, 1, 12);
    const days_of_week = expandField(dowField, 0, 6);

    return {
      minutes,
      hours,
      days_of_month,
      months,
      days_of_week,
      command,
    };
  }
  
  async explainCronExpression(expression: string): Promise<string> {
    try {
      const prompt = `Explain this cron schedule in a way that is easy to understand "${expression}". Do not invent values.
    For Example like this: 
    This cron job will execute the \`/usr/bin/find\` command:
    * Every 15 minutes (0, 15, 30, 45)
    * At 12:00 AM (midnight)
    *  On the 1st, 2nd, 3rd, and 15th days of the month
    * Every other month
    * Only on Mondays, Tuesdays, Wednesdays, Thursdays, and Fridays.`;
      return await this.genai.generateText(prompt);
    } catch (error) {
      throw new BadRequestException(
        `Failed to generate explanation: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}

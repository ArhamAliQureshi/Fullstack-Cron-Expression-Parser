import { IsString, IsNotEmpty, Matches } from 'class-validator';

export class CronExpressionDto {
  @IsString({ message: 'Expression must be a string' })
  @IsNotEmpty({ message: 'Expression cannot be empty' })
  @Matches(/^[\d\s\*\/\-\,]+/, {
    message: 'Invalid cron expression format. Only numbers, spaces, *, /, -, and commas are allowed.',
  })
  expression: string;
}


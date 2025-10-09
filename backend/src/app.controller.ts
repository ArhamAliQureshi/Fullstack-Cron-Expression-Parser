import { Body, Controller, Get, Post } from '@nestjs/common';
import { CronParseResult } from './types';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth(): { status: string; timestamp: string } {
    return this.appService.getHealth();
  }
  @Post('parse')
  postParseCronExpression(@Body('expression') expression: string): CronParseResult {
    return this.appService.parseCronExpression(expression);
  }

  @Post('explain')
  postExplainCronExpression(@Body('expression') expression: string): Promise<string> {
    return this.appService.explainCronExpression(expression);
  }
}

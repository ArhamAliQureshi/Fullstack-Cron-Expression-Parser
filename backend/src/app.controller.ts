import { Body, Controller, Get, Post } from '@nestjs/common';
import { CronParseResult } from './types';
import { AppService } from './app.service';
import { CronExpressionDto } from './dto/cron-expression.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth(): { status: string; timestamp: string } {
    return this.appService.getHealth();
  }

  @Post('parse')
  postParseCronExpression(@Body() dto: CronExpressionDto): CronParseResult {
    return this.appService.parseCronExpression(dto.expression);
  }

  @Post('explain')
  postExplainCronExpression(@Body() dto: CronExpressionDto): Promise<string> {
    return this.appService.explainCronExpression(dto.expression);
  }
}

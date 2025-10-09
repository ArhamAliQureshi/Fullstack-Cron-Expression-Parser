import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const { method, originalUrl } = req;
    const startTimeMs = Date.now();

    res.on('finish', () => {
      const durationMs = Date.now() - startTimeMs;
      const { statusCode } = res;
      // Log after response is sent to capture final status and duration
      // Use a single line for easy ingestion by log processors
      console.log(
        `[Request] ${method} ${originalUrl} -> ${statusCode} (${durationMs}ms)`,
      );
    });

    next();
  }
}



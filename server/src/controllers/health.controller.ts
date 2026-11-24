import type { Request, Response } from 'express';
import { HealthService } from '../services/health.service.js';

const healthService = new HealthService();

export function getHealth(_req: Request, res: Response) {
  res.json(healthService.getStatus());
}

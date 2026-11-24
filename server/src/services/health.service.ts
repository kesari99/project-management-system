export class HealthService {
  getStatus() {
    return {
      ok: true,
      timestamp: new Date().toISOString(),
    };
  }
}

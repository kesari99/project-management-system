export class AppError extends Error {
  explanation: any;
  statusCode: any;
  constructor(message: any, statusCode: any) {
    super(message);
    this.statusCode = statusCode;
    this.explanation = message;
  }
}

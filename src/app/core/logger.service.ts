import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class LoggerService {

  constructor() {}

  private getCurrentTime(): string {
    const now = new Date();
    return now.toISOString();
  }

  info(message: string): void {
    console.info(`[${this.getCurrentTime()}] [Info] : ${message}`);
  }

  warn(message: string): void {
    console.warn(`[${this.getCurrentTime()}] [Warning] : ${message}`);
  }

  error(message: string): void {
    console.error(`[${this.getCurrentTime()}] [Error] : ${message}`);
  }

  debug(message: string): void {
    console.debug(`[${this.getCurrentTime()}] [Debug] : ${message}`);
  }

  fatal(message: string): void {
    console.error(`[${this.getCurrentTime()}] [Fatal] : ${message}`);
  }
}

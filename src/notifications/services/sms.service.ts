import { Injectable } from '@nestjs/common';

@Injectable()
export class SmsService {
  send(recipient: string, message: string): void {
    console.log(`Sending SMS to ${recipient}: ${message}`);
  }
}

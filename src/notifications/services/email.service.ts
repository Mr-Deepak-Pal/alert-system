import { Injectable } from '@nestjs/common';

@Injectable()
export class EmailService {
  send(recipient: string, message: string): void {
    console.log(`Sending Email to ${recipient}: ${message}`);
  }
}

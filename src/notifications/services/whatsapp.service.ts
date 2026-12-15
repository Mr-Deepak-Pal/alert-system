import { Injectable } from '@nestjs/common';

@Injectable()
export class WhatsAppService {
  send(recipient: string, message: string): void {
    console.log(`Sending WhatsApp to ${recipient}: ${message}`);
  }
}

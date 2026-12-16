import { Injectable } from '@nestjs/common';
import { NotificationChannel } from '../dto/send-notification.dto';
import { NotificationSender } from '../types/notification-sender.type';

@Injectable()
export class WhatsAppService implements NotificationSender {
  readonly channel = NotificationChannel.WHATSAPP;

  send(recipient: string, message: string): void {
    console.log(`Sending WhatsApp to ${recipient}: ${message}`);
  }
}

import { Injectable } from '@nestjs/common';
import { NotificationChannel } from '../dto/send-notification.dto';
import { NotificationSender } from '../types/notification-sender.type';

@Injectable()
export class SmsService implements NotificationSender {
  readonly channel = NotificationChannel.SMS;

  send(recipient: string, message: string): void {
    console.log(`Sending SMS to ${recipient}: ${message}`);
  }
}

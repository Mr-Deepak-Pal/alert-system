import { Injectable } from '@nestjs/common';
import { NotificationChannel } from '../dto/send-notification.dto';
import { NotificationSender } from '../types/notification-sender.type';

@Injectable()
export class EmailService implements NotificationSender {
  readonly channel = NotificationChannel.EMAIL;

  send(recipient: string, message: string): void {
    console.log(`Sending Email to ${recipient}: ${message}`);
  }
}

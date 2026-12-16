import { Injectable } from '@nestjs/common';
import { NotificationChannel } from '../dto/send-notification.dto';
import { NotificationSender } from '../types/notification-sender.type';

@Injectable()
export class PushService implements NotificationSender {
  readonly channel = NotificationChannel.PUSH;

  send(recipient: string, message: string): void {
    console.log(`Sending Push notification to ${recipient}: ${message}`);
  }
}

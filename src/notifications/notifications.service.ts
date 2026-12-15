import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import {
  NotificationChannel,
  SendNotificationDto,
} from './dto/send-notification.dto';

type NotificationRecord = SendNotificationDto & {
  id: string;
  status: string;
  createdAt: Date;
};

@Injectable()
export class NotificationsService {
  private notificationHistory: NotificationRecord[] = [];

  sendNotification(dto: SendNotificationDto) {
    const { channel, recipient, message } = dto;

    if (channel === NotificationChannel.EMAIL) {
      console.log(
        `Sending Email to ${recipient}: ${message}`,
      );
    } else if (channel === NotificationChannel.SMS) {
      console.log(
        `Sending SMS to ${recipient}: ${message}`,
      );
    } else if (
      channel === NotificationChannel.WHATSAPP
    ) {
      console.log(
        `Sending WhatsApp to ${recipient}: ${message}`,
      );
    } else {
      throw new BadRequestException(
        'Unsupported notification channel',
      );
    }

    const notification: NotificationRecord = {
      id: randomUUID(),
      channel,
      recipient,
      message,
      status: 'SIMULATED_SENT',
      createdAt: new Date(),
    };

    this.notificationHistory.push(notification);

    return {
      success: true,
      data: notification,
    };
  }

  getHistory() {
    return this.notificationHistory;
  }
}
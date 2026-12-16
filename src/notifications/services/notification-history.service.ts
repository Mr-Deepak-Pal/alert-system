import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { NotificationChannel } from '../dto/send-notification.dto';
import { NotificationRecord } from '../types/notification-record.type';

@Injectable()
export class NotificationHistoryService {
  private readonly history: NotificationRecord[] = [];

  recordSent(
    channel: NotificationChannel,
    recipient: string,
    message: string,
  ): NotificationRecord {
    const notification: NotificationRecord = {
      id: randomUUID(),
      channel,
      recipient,
      message,
      status: 'SIMULATED_SENT',
      createdAt: new Date(),
    };

    this.history.push(notification);

    return notification;
  }

  findAll(): NotificationRecord[] {
    return [...this.history];
  }
}

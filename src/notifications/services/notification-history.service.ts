import { Injectable } from '@nestjs/common';
import { NotificationRecord } from '../types/notification-record.type';

@Injectable()
export class NotificationHistoryService {
  private readonly history: NotificationRecord[] = [];

  save(notification: NotificationRecord): void {
    this.history.push(notification);
  }

  findAll(): NotificationRecord[] {
    return [...this.history];
  }
}

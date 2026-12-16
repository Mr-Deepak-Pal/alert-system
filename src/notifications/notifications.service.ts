import { BadRequestException, Inject, Injectable } from '@nestjs/common';

import {
  NotificationChannel,
  SendNotificationDto,
} from './dto/send-notification.dto';

import { NotificationHistoryService } from './services/notification-history.service';
import {
  NOTIFICATION_SENDERS,
  NotificationSender,
} from './types/notification-sender.type';

@Injectable()
export class NotificationsService {
  constructor(
    @Inject(NOTIFICATION_SENDERS)
    private readonly senders: NotificationSender[],
    private readonly historyService: NotificationHistoryService,
  ) {}

  sendNotification(dto: SendNotificationDto) {
    const { channel, recipient, message } = dto;

    const sender = this.senders.find(
      (candidate) => candidate.channel === channel,
    );

    if (!sender) {
      throw new BadRequestException('Unsupported notification channel');
    }

    sender.send(recipient, message);

    const notification = this.historyService.recordSent(
      channel,
      recipient,
      message,
    );

    return {
      success: true,
      data: notification,
    };
  }

  getHistory() {
    return this.historyService.findAll();
  }
}

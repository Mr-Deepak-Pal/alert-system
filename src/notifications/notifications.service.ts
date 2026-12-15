import { Injectable, BadRequestException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import {
  NotificationChannel,
  SendNotificationDto,
} from './dto/send-notification.dto';

import { EmailService } from './services/email.service';
import { SmsService } from './services/sms.service';
import { WhatsAppService } from './services/whatsapp.service';
import { NotificationHistoryService } from './services/notification-history.service';
import { NotificationRecord } from './types/notification-record.type';

@Injectable()
export class NotificationsService {
  constructor(
    private readonly emailService: EmailService,
    private readonly smsService: SmsService,
    private readonly whatsAppService: WhatsAppService,
    private readonly historyService: NotificationHistoryService,
  ) {}

  sendNotification(dto: SendNotificationDto) {
    const { channel, recipient, message } = dto;

    if (channel === NotificationChannel.EMAIL) {
      this.emailService.send(recipient, message);
    } else if (channel === NotificationChannel.SMS) {
      this.smsService.send(recipient, message);
    } else if (channel === NotificationChannel.WHATSAPP) {
      this.whatsAppService.send(recipient, message);
    } else {
      throw new BadRequestException('Unsupported notification channel');
    }

    const notification: NotificationRecord = {
      id: randomUUID(),
      channel,
      recipient,
      message,
      status: 'SIMULATED_SENT',
      createdAt: new Date(),
    };

    this.historyService.save(notification);

    return {
      success: true,
      data: notification,
    };
  }

  getHistory() {
    return this.historyService.findAll();
  }
}

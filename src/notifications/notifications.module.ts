import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { EmailService } from './services/email.service';
import { SmsService } from './services/sms.service';
import { WhatsAppService } from './services/whatsapp.service';
import { NotificationHistoryService } from './services/notification-history.service';
import { PushService } from './services/push.service';
import { NOTIFICATION_SENDERS } from './types/notification-sender.type';

@Module({
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    EmailService,
    SmsService,
    WhatsAppService,
    PushService,
    NotificationHistoryService,
    {
      provide: NOTIFICATION_SENDERS,
      inject: [EmailService, SmsService, WhatsAppService, PushService],
      useFactory: (
        email: EmailService,
        sms: SmsService,
        whatsApp: WhatsAppService,
        push: PushService,
      ) => [email, sms, whatsApp, push],
    },
  ],
})
export class NotificationsModule {}

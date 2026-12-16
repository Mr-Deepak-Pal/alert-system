import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';

import {
  NotificationChannel,
  SendNotificationDto,
} from './dto/send-notification.dto';
import { NotificationsService } from './notifications.service';
import { NotificationHistoryService } from './services/notification-history.service';
import { NotificationRecord } from './types/notification-record.type';
import {
  NOTIFICATION_SENDERS,
  NotificationSender,
} from './types/notification-sender.type';

describe('NotificationsService', () => {
  let service: NotificationsService;

  const emailSender: NotificationSender = {
    channel: NotificationChannel.EMAIL,
    send: jest.fn(),
  };
  const smsSender: NotificationSender = {
    channel: NotificationChannel.SMS,
    send: jest.fn(),
  };
  const pushSender: NotificationSender = {
    channel: NotificationChannel.PUSH,
    send: jest.fn(),
  };
  const historyService = {
    recordSent: jest.fn(),
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    jest.resetAllMocks();

    const module = await Test.createTestingModule({
      providers: [
        NotificationsService,
        {
          provide: NOTIFICATION_SENDERS,
          useValue: [emailSender, smsSender, pushSender],
        },
        { provide: NotificationHistoryService, useValue: historyService },
      ],
    }).compile();

    service = module.get(NotificationsService);
  });

  it('sends an email and records the successful notification', () => {
    const dto: SendNotificationDto = {
      channel: NotificationChannel.EMAIL,
      recipient: 'learner@example.com',
      message: 'Learn SRP',
    };
    const notification: NotificationRecord = {
      id: 'notification-id',
      ...dto,
      status: 'SIMULATED_SENT',
      createdAt: new Date('2026-12-16T00:00:00.000Z'),
    };
    historyService.recordSent.mockReturnValue(notification);

    const result = service.sendNotification(dto);

    expect(emailSender.send).toHaveBeenCalledWith(dto.recipient, dto.message);
    expect(smsSender.send).not.toHaveBeenCalled();
    expect(pushSender.send).not.toHaveBeenCalled();
    expect(historyService.recordSent).toHaveBeenCalledWith(
      dto.channel,
      dto.recipient,
      dto.message,
    );
    expect(result).toEqual({ success: true, data: notification });
  });

  it('does not record a notification when delivery fails', () => {
    const dto: SendNotificationDto = {
      channel: NotificationChannel.SMS,
      recipient: '+910000000000',
      message: 'Delivery fails',
    };
    jest.mocked(smsSender.send).mockImplementation(() => {
      throw new Error('SMS provider unavailable');
    });

    expect(() => service.sendNotification(dto)).toThrow(
      'SMS provider unavailable',
    );
    expect(historyService.recordSent).not.toHaveBeenCalled();
  });

  it('uses a newly added sender without changing the notification workflow', () => {
    const dto: SendNotificationDto = {
      channel: NotificationChannel.PUSH,
      recipient: 'device-token',
      message: 'Push message',
    };
    const notification: NotificationRecord = {
      id: 'push-id',
      ...dto,
      status: 'SIMULATED_SENT',
      createdAt: new Date('2026-12-16T00:00:00.000Z'),
    };
    historyService.recordSent.mockReturnValue(notification);

    service.sendNotification(dto);

    expect(pushSender.send).toHaveBeenCalledWith(dto.recipient, dto.message);
    expect(historyService.recordSent).toHaveBeenCalledWith(
      dto.channel,
      dto.recipient,
      dto.message,
    );
  });

  it('rejects a channel that has no registered sender', () => {
    const dto: SendNotificationDto = {
      channel: 'TELEGRAM' as NotificationChannel,
      recipient: 'chat-id',
      message: 'Telegram message',
    };

    expect(() => service.sendNotification(dto)).toThrow(BadRequestException);
    expect(historyService.recordSent).not.toHaveBeenCalled();
  });

  it('returns notification history', () => {
    historyService.findAll.mockReturnValue([]);

    expect(service.getHistory()).toEqual([]);
    expect(historyService.findAll).toHaveBeenCalledTimes(1);
  });
});

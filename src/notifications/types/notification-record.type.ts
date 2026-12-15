import { SendNotificationDto } from '../dto/send-notification.dto';

export type NotificationRecord = SendNotificationDto & {
  id: string;
  status: string;
  createdAt: Date;
};

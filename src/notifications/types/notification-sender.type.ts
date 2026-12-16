import { NotificationChannel } from '../dto/send-notification.dto';

export const NOTIFICATION_SENDERS = Symbol('NOTIFICATION_SENDERS');

export interface NotificationSender {
  readonly channel: NotificationChannel;
  send(recipient: string, message: string): void;
}

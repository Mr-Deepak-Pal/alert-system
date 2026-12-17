import { NotificationChannel } from '../dto/send-notification.dto';
import { NotificationSender } from '../types/notification-sender.type';
import { EmailService } from './email.service';
import { PushService } from './push.service';
import { SmsService } from './sms.service';
import { WhatsAppService } from './whatsapp.service';

type SenderConstructor = new () => NotificationSender;

describe.each<[string, SenderConstructor, NotificationChannel]>([
  ['EmailService', EmailService, NotificationChannel.EMAIL],
  ['SmsService', SmsService, NotificationChannel.SMS],
  ['WhatsAppService', WhatsAppService, NotificationChannel.WHATSAPP],
  ['PushService', PushService, NotificationChannel.PUSH],
])('%s NotificationSender contract', (_, Sender, expectedChannel) => {
  let consoleLog: jest.SpiedFunction<typeof console.log>;

  beforeEach(() => {
    consoleLog = jest.spyOn(console, 'log').mockImplementation();
  });

  afterEach(() => {
    consoleLog.mockRestore();
  });

  it('identifies the channel it handles', () => {
    const sender: NotificationSender = new Sender();

    expect(sender.channel).toBe(expectedChannel);
  });

  it('accepts the send operation promised by the contract', () => {
    const sender: NotificationSender = new Sender();

    expect(() => sender.send('recipient', 'message')).not.toThrow();
    expect(consoleLog).toHaveBeenCalledTimes(1);
  });
});

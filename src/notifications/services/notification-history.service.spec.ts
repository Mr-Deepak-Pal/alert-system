import { NotificationChannel } from '../dto/send-notification.dto';
import { NotificationHistoryService } from './notification-history.service';

describe('NotificationHistoryService', () => {
  it('creates and stores a sent notification record', () => {
    const service = new NotificationHistoryService();

    const notification = service.recordSent(
      NotificationChannel.EMAIL,
      'learner@example.com',
      'Learn SRP',
    );

    expect(notification).toEqual({
      id: expect.any(String),
      channel: NotificationChannel.EMAIL,
      recipient: 'learner@example.com',
      message: 'Learn SRP',
      status: 'SIMULATED_SENT',
      createdAt: expect.any(Date),
    });
    expect(service.findAll()).toEqual([notification]);
  });

  it('does not expose its mutable history array', () => {
    const service = new NotificationHistoryService();
    const returnedHistory = service.findAll();

    returnedHistory.push(
      service.recordSent(
        NotificationChannel.SMS,
        '+910000000000',
        'Stored internally',
      ),
    );

    expect(service.findAll()).toHaveLength(1);
  });
});

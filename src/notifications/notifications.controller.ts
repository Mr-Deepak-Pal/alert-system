import {
  Controller,
  Post,
  Get,
  Body,
} from '@nestjs/common';

import { NotificationsService } from './notifications.service';
import { SendNotificationDto } from './dto/send-notification.dto';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly notificationsService: NotificationsService,
  ) {}

  @Post('send')
  sendNotification(
    @Body() dto: SendNotificationDto,
  ) {
    return this.notificationsService.sendNotification(dto);
  }

  @Get('history')
  getHistory() {
    return this.notificationsService.getHistory();
  }
}
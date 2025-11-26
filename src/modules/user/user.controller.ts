import { Controller, Get, HttpStatus } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Get('health')
  async health() {
    return this.service.health();
  }
}

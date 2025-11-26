import { Test, TestingModule } from '@nestjs/testing';

import { UserService } from './user.service';
import { HttpStatus } from '@nestjs/common';

describe('userService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  describe('health', () => {
    it('should return json status ok', async () => {
      const result = await service.health();
      expect(result).toEqual({ status: HttpStatus.OK, message: 'Status UP' });
    });
  });
});

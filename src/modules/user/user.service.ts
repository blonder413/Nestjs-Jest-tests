import { HttpStatus } from "@nestjs/common";

export class UserService {
  async health() {
    return {
      status: HttpStatus.OK,
      message: 'Status UP',
    };
  }
}

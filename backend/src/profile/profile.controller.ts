import { Controller, Get } from '@nestjs/common';

@Controller('api/profile')
export class ProfileController {
  @Get()
  getProfile() {
    return {
      name: 'Mohamed',
      role: 'Frontend Developer',
      message: 'Hello from NestJS 🚀',
    };
  }
}

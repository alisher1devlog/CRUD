import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getAllUsers(): object[] {
    return [
      { name: 'Ali', age: 20 },
      { name: 'Jasur', age: 20 },
      { name: 'Ilyos', age: 20 },
      { name: 'Alisher', age: 20 },
    ];
  }
}

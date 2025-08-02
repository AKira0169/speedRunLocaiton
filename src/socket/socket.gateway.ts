import { forwardRef, Inject, Injectable } from '@nestjs/common';
import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
} from '@nestjs/websockets';
import { plainToClass } from 'class-transformer';
import { validate } from 'class-validator';
import { Server } from 'socket.io';
import { CreateLocationDto } from 'src/location/dto/create-location.dto';
import { LocationService } from 'src/location/location.service';

@Injectable()
@WebSocketGateway()
export class SocketGateway {
  constructor(
    @Inject(forwardRef(() => LocationService))
    private readonly locationModule: LocationService,
  ) {}

  @WebSocketServer()
  server: Server;

  @SubscribeMessage('newLocation')
  async create(@MessageBody() createSocketDto: string) {
    const parsed = JSON.parse(createSocketDto) as CreateLocationDto;
    const myDtoInstance = plainToClass(CreateLocationDto, parsed);
    const errors = await validate(myDtoInstance);
    if (errors.length > 0) {
      throw new Error('Validation failed');
    }
    await this.locationModule.create(myDtoInstance);
    return myDtoInstance;
  }
}

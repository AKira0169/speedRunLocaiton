import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tag } from './entities/tag.entity';
import { Location } from './entities/location.entity';
import { SocketGateway } from 'src/socket/socket.gateway';

@Injectable()
export class LocationService {
  constructor(
    @InjectRepository(Location)
    private locationRepository: Repository<Location>,
    @InjectRepository(Tag)
    private tagRepository: Repository<Tag>,
    @Inject(forwardRef(() => SocketGateway))
    private readonly socketGateway: SocketGateway,
  ) {}

  async create(createLocationDto: CreateLocationDto) {
    const { tags, ...locationData } = createLocationDto;
    const location = this.locationRepository.create(locationData);

    const tagEntities = await Promise.all(
      tags.map(async (tagName) => {
        let tag = await this.tagRepository.findOne({
          where: { name: tagName },
        });
        if (!tag) {
          tag = this.tagRepository.create({ name: tagName });
          await this.tagRepository.save(tag);
        }
        return tag;
      }),
    );

    location.tags = tagEntities;
    await this.locationRepository.save(location);

    this.socketGateway.server.emit('newLocation', location);

    return location;
  }

  async findAll() {
    const locations = await this.locationRepository.find({
      relations: ['tags'],
    });

    return locations.map((location) => ({
      ...location,
      tags: location.tags.map((tag) => tag.name),
    }));
  }

  async remove(id: number) {
    await this.locationRepository.delete(id);
  }
}

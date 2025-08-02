import { Entity, ManyToMany } from 'typeorm';
import { Tag } from './tag.entity';

@Entity()
export class Location {
  id: number;
  name: string;
  lat: number;
  lng: number;
  @ManyToMany(() => Tag, (tag) => tag.locations)
  tags: Tag[];
}

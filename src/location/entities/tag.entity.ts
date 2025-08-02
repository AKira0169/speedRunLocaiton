import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { Location } from './location.entity';

@Entity()
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: string;
  @ManyToMany(() => Location, (location) => location.tags)
  locations: Location[];
}

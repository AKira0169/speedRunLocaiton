import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Tag } from './tag.entity';

@Entity()
export class Location {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  name: string;
  @Column('double precision')
  lat: number;
  @Column('double precision')
  lng: number;

  @ManyToMany(() => Tag, (tag) => tag.locations)
  @JoinTable()
  tags: Tag[];
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import Artist from './artist.entity';

@Entity()
export default class Album {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  symbol!: string;

  @ManyToOne(() => Artist, (artist) => artist.albums, { onDelete: 'CASCADE' })
  artist!: Artist;

  @Column({ nullable: true })
  contractAddress?: string;

  @Column({ default: () => 'CURRENT_TIMESTAMP' })
  createdDate!: Date;

  @Column({ default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedDate!: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import Album from './album.entity';

@Entity()
export default class Artist {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  walletAddress!: string;

  @Column({ nullable: true })
  profilePicture?: string;

  @OneToMany(() => Album, (album) => album.artist)
  albums!: Album[];
}

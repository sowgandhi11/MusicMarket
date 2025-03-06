import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import Album from './album.entity';

@Entity()
export default class Artist {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ name: 'wallet_address' })
  walletAddress!: string;

  @Column({ name: 'token_address' })
  tokenAddress?: string;

//   @Column({ nullable: true })
//   profilePicture?: string;

  @OneToMany(() => Album, (album) => album.artist)
  albums!: Album[];
}

import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Game, GameMetaType, User } from "../..";

@Entity()
export class Giveaway {
  @PrimaryGeneratedColumn({ name: "giveaway_id" })
  id!: number;

  @Column({
    type: "enum",
    enum: GameMetaType,
    enumName: "game_meta_type",
  })
  type!: GameMetaType;

  @Column()
  name!: string;

  @Column()
  steamId!: string;

  @Column()
  href!: string;

  @Column()
  isOngoing!: boolean;

  @ManyToOne(() => Game, (game) => game.giveawayAdditionGiveaway, {
    nullable: true,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "game_id" })
  gameParent?: Game;

  @ManyToMany(() => User, (user) => user.notifiedGiveaways)
  @JoinTable({
    name: "giveaway_notified_users",
    joinColumn: {
      name: "giveawayId",
      referencedColumnName: "id",
    },
    inverseJoinColumn: {
      name: "userId",
      referencedColumnName: "id",
    },
  })
  alreadyNotifiedUsers!: User[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

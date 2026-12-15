import { In, Not, Repository } from "typeorm";

import { Giveaway, User } from "../..";

import { GameMetaType } from "../../games/meta/gameMeta.types";
import { GiveawayEntity } from "../../../bot/jobs/jobs.types";

export class GiveawayService {
  constructor(private readonly giveawayRepository: Repository<Giveaway>) {}

  async upsertGiveawayRecord(item: GiveawayEntity): Promise<void> {
    let giveawayEntity = await this.giveawayRepository.findOne({
      where: { steamId: item.steamId },
    });

    if (!giveawayEntity)
      giveawayEntity = this.giveawayRepository.create({
        name: item.name,
        type: item.type === "game" ? GameMetaType.GAME : GameMetaType.ADDITION,
        steamId: item.steamId,
        href: item.href,
        gameParent: "game" in item ? item.game : undefined,
        isOngoing: true,
      });

    await this.giveawayRepository.save(giveawayEntity);
  }

  async upsertNotifiedUsers(steamId: string, users: User[]): Promise<void> {
    const giveawayEntity = await this.giveawayRepository.findOne({
      where: { steamId },
      relations: {
        alreadyNotifiedUsers: true,
      },
    });

    if (!giveawayEntity) {
      throw new Error(`Giveaway ${steamId} not found`);
    }

    giveawayEntity.alreadyNotifiedUsers = [
      ...new Map(
        [...giveawayEntity.alreadyNotifiedUsers, ...users].map((user) => [
          user.id,
          user,
        ]),
      ).values(),
    ];

    await this.giveawayRepository.save(giveawayEntity);
  }

  async getEndedGiveaways(steamIds: string[]): Promise<Giveaway[]> {
    if (!steamIds.length) return [];

    return this.giveawayRepository.find({
      where: { steamId: Not(In(steamIds)) },
    });
  }

  async findAndResponseAboutRepetableRecord(
    entitySteamId: string,
  ): Promise<Giveaway | null> {
    return await this.giveawayRepository.findOne({
      where: { steamId: entitySteamId },
      relations: { alreadyNotifiedUsers: true },
    });
  }

  async deleteGiveawayRecord(itemId: number): Promise<void> {
    const record = await this.giveawayRepository.findOne({
      where: { id: itemId },
    });

    if (!record)
      throw new Error("Не удалось найти запись о раздаче при удалении.");

    await this.giveawayRepository.remove(record);
  }
}

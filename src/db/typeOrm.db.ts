import { DataSource } from "typeorm";

import { ConfigService } from "../config/";
import {
  Additions,
  Game,
  GameMeta,
  GameNewsSubscription,
  Giveaway,
  News,
  PriceHistory,
  User,
  UserNewsSubscription,
} from "../modules";

const configService = new ConfigService();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: configService.get("DB_HOST"),
  port: Number(configService.get("DB_PORT")),
  username: configService.get("DB_USERNAME"),
  password: configService.get("DB_PASSWORD"),
  database: configService.get("DB_NAME"),
  entities: [
    Game,
    User,
    News,
    GameMeta,
    UserNewsSubscription,
    GameNewsSubscription,
    Additions,
    PriceHistory,
    Giveaway,
  ],
  migrations: [__dirname + "/../db/migrations/*.{ts,js}"],
  synchronize: false,
  logging: true,
});

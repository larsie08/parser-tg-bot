import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1797343140727 implements MigrationInterface {
    name = 'Migration1797343140727'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "giveaway" ("giveaway_id" SERIAL NOT NULL, "type" "public"."game_meta_type" NOT NULL, "name" character varying NOT NULL, "steamId" character varying NOT NULL, "href" character varying NOT NULL, "isOngoing" boolean NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "game_id" integer, CONSTRAINT "PK_7dbd664375479bb84a115034f9d" PRIMARY KEY ("giveaway_id"))`);
        await queryRunner.query(`CREATE TABLE "giveaway_notified_users" ("giveawayId" integer NOT NULL, "userId" integer NOT NULL, CONSTRAINT "PK_a53e1f79417a228714f2f6313b6" PRIMARY KEY ("giveawayId", "userId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_4776e8b77788a5aad6d6cf2168" ON "giveaway_notified_users"  ("giveawayId") `);
        await queryRunner.query(`CREATE INDEX "IDX_eda75d73c10396fb3000fe41e0" ON "giveaway_notified_users"  ("userId") `);
        await queryRunner.query(`ALTER TABLE "giveaway" ADD CONSTRAINT "FK_6ac5ff8065656f8bcb675b8072f" FOREIGN KEY ("game_id") REFERENCES "game"("game_id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "giveaway_notified_users" ADD CONSTRAINT "FK_4776e8b77788a5aad6d6cf21686" FOREIGN KEY ("giveawayId") REFERENCES "giveaway"("giveaway_id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "giveaway_notified_users" ADD CONSTRAINT "FK_eda75d73c10396fb3000fe41e08" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "giveaway_notified_users" DROP CONSTRAINT "FK_eda75d73c10396fb3000fe41e08"`);
        await queryRunner.query(`ALTER TABLE "giveaway_notified_users" DROP CONSTRAINT "FK_4776e8b77788a5aad6d6cf21686"`);
        await queryRunner.query(`ALTER TABLE "giveaway" DROP CONSTRAINT "FK_6ac5ff8065656f8bcb675b8072f"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_eda75d73c10396fb3000fe41e0"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4776e8b77788a5aad6d6cf2168"`);
        await queryRunner.query(`DROP TABLE "giveaway_notified_users"`);
        await queryRunner.query(`DROP TABLE "giveaway"`);
    }

}

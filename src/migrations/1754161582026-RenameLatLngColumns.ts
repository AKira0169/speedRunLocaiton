import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameLatLngColumns1754161582026 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "location" RENAME COLUMN "latitude" TO "lat"`,
    );
    await queryRunner.query(
      `ALTER TABLE "location" RENAME COLUMN "longitude" TO "lng"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "location" RENAME COLUMN "lat" TO "latitude"`,
    );
    await queryRunner.query(
      `ALTER TABLE "location" RENAME COLUMN "lng" TO "longitude"`,
    );
  }
}

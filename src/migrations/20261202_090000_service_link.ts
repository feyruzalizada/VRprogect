import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// a service card can send its button straight to another site; the VR Akademiya card gets the academy's own
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" ADD COLUMN "link" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_link" varchar;
  UPDATE "services" SET "link" = 'https://vracademy.pro' WHERE "title" ILIKE 'VR Akademiya%';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" DROP COLUMN "link";
  ALTER TABLE "_services_v" DROP COLUMN "version_link";`)
}

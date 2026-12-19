// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { it, expect } from "vitest";

it("shares only online status, keeps full rows owner/admin-only, and rejects guests", async () => {
  const db = new PGlite();
  try {
    await db.exec(`
      CREATE ROLE anon; CREATE ROLE authenticated;
      CREATE ROLE service_role;
      CREATE SCHEMA auth;
      CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS
        $$ SELECT nullif(current_setting('test.uid', true), '')::uuid $$;
      GRANT USAGE ON SCHEMA auth TO authenticated;
      CREATE TYPE public.app_role AS ENUM ('admin','user');
      CREATE FUNCTION public.has_role(uuid,public.app_role) RETURNS boolean LANGUAGE sql STABLE AS
        $$ SELECT coalesce(current_setting('test.admin',true),'false') = 'true' $$;
      CREATE TABLE public.user_presence(user_id uuid PRIMARY KEY,is_online boolean,last_seen timestamptz,updated_at timestamptz);
      GRANT SELECT,INSERT,UPDATE ON public.user_presence TO authenticated;
      ALTER TABLE public.user_presence ENABLE ROW LEVEL SECURITY;
      CREATE POLICY "Signed-in users can read presence" ON public.user_presence FOR SELECT TO authenticated USING(auth.uid() IS NOT NULL);
      CREATE POLICY "Admins full access presence" ON public.user_presence FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin'));
      CREATE POLICY "Users can upsert own presence" ON public.user_presence FOR INSERT TO authenticated WITH CHECK(auth.uid()=user_id);
      CREATE POLICY "Users can update own presence" ON public.user_presence FOR UPDATE TO authenticated USING(auth.uid()=user_id);
      INSERT INTO public.user_presence VALUES
        ('00000000-0000-0000-0000-000000000001',true,now(),now()),
        ('00000000-0000-0000-0000-000000000002',false,now(),now());
    `);
    await db.exec(readFileSync("drizzle/migrations/0002_private_presence_online_projection.sql", "utf8"));
    await db.exec(`SET ROLE authenticated; SET test.uid='00000000-0000-0000-0000-000000000001';`);
    expect((await db.query("SELECT * FROM public.user_presence")).rows).toHaveLength(1);
    const status = await db.query("SELECT * FROM public.get_online_status(ARRAY['00000000-0000-0000-0000-000000000002']::uuid[])");
    expect(status.rows).toEqual([{ user_id: "00000000-0000-0000-0000-000000000002", is_online: false }]);
    expect((await db.query("UPDATE public.user_presence SET is_online=false WHERE user_id=auth.uid() RETURNING user_id")).rows).toHaveLength(1);
    expect((await db.query("UPDATE public.user_presence SET is_online=true WHERE user_id<>auth.uid() RETURNING user_id")).rows).toHaveLength(0);
    await expect(db.query("SELECT * FROM public.get_online_status(array_fill(auth.uid(),ARRAY[201]))")).rejects.toThrow("at most 200");
    await db.exec("SET test.admin='true';");
    expect((await db.query("SELECT * FROM public.user_presence")).rows).toHaveLength(2);
    await db.exec("RESET ROLE; SET ROLE anon;");
    await expect(db.query("SELECT * FROM public.get_online_status('{}'::uuid[])")).rejects.toThrow("permission denied");
    await db.exec("RESET ROLE; SET ROLE authenticated; SET test.uid='';");
    await expect(db.query("SELECT * FROM public.get_online_status('{}'::uuid[])")).rejects.toThrow("Sign in required");
  } finally { await db.close(); }
}, 30000);
import { neon } from '@neondatabase/serverless';

const sql = neon('postgresql://neondb_owner:npg_IX7Ze3nTCQkY@ep-nameless-dew-be9lz3hi-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require');


export async function GET() {
  const rows = await sql`SELECT * FROM reviews`;
  return Response.json(rows);
}

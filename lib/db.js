import { Pool } from 'pg';


// koneksi ke Neon (pakai URL yang kamu kasih)
export const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_me0oQSEs2TxA@ep-broad-waterfall-a1pb21q1-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: {
    rejectUnauthorized: false,
  },
});

import { supabase } from './supabase.js';

/**
 * Initialize and verify Supabase PostgreSQL connection
 */
export const connectDB = async () => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('[LinkForge DB] Missing SUPABASE_URL or SUPABASE_KEY in environment variables.');
    throw new Error('Supabase environment variables are missing.');
  }

  try {
    // Quick probe query to confirm database accessibility
    const { error } = await supabase.from('urls').select('id', { head: true, count: 'exact' });

    if (error) {
      console.error('[LinkForge DB] Supabase database query failed:', error.message);
      throw error;
    }

    console.log(`[LinkForge DB] Connected to Supabase PostgreSQL: ${supabaseUrl}`);
  } catch (err) {
    console.error(`[LinkForge DB] Failed to connect to Supabase:`, err.message);
    throw err;
  }
};

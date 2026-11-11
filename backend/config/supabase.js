// import {createClient} from '@supabase/supabase-js';
// import dotenv from 'dotenv';

// dotenv.config();

// export const supabase = createClient(
//     process.env.SUPABASE_URL,
//     process.env.SUPABASE_PUBLISHABLE_KEY
// );


import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mpuqglzynijcgibayluf.supabase.co';
const supabaseKey = 'sb_publishable_xDTZbK_4P4ZPQYTqwxL-8g_wT3kzqQp';

export const supabase = createClient(supabaseUrl, supabaseKey);
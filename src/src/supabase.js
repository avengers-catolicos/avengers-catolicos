import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://tnbqihdkvsrifftygigt.supabase.co';

const SUPABASE_KEY = 'sb_publishable_xxT8ocQ7r6DVQW-o7mgRQQ_KcgD_IB6';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

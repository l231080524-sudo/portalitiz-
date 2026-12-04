const SUPABASE_URL = 'https://hhwsqgohkqwbnthjbxdk.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_u_a3jaAL6pTh8v21tVIcaw_g9aGKW_m';

const supabaseClient = window.ITIZ_ADMIN_DEMO ? null : window.supabase?.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

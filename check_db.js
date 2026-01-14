import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
    // Check Profiles
    console.log('Checking profiles...');
    const { data: profiles, error: pError } = await supabase.from('profiles').select('*');
    if (pError) console.error('Profile Error:', pError);
    else console.log('Profiles found:', profiles.length, profiles);

    // Check transactions
    console.log('Checking transactions...');
    const { data: tx, error: txError } = await supabase.from('transactions').select('*');
    if (txError) console.error('Tx Error:', txError);
    else console.log('All Transactions:', tx);

    // Check withdrawals
    console.log('Checking withdrawals...');
    const { data: wd, error: wdError } = await supabase.from('withdrawals').select('*');
    if (wdError) console.error('Wd Error:', wdError);
    else console.log('All Withdrawals:', wd);
}
check();

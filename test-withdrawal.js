
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase URL or Key in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testWithdrawal() {
    console.log('--- Testing Withdrawal Alert ---');

    // 1. Get a user (Assuming logged in or getting first user)
    // For script, we might need a real user ID. Let's try to get one.
    console.log('Fetching a user...');
    const { data: { users }, error: userError } = await supabase.auth.admin.listUsers();
    // Admin API requires service role, which we might not have in .env. 
    // Let's try to fetch from profiles if RLS allows public read.

    const { data: profiles, error: profileError } = await supabase.from('profiles').select('id').limit(1);

    if (profileError || !profiles || profiles.length === 0) {
        console.error('Could not find any user to test with. Please sign up in the app first.');
        return;
    }

    const userId = profiles[0].id;
    console.log(`Simulating withdrawal for User ID: ${userId}`);

    // 2. Insert Fake Withdrawal
    const { data, error } = await supabase.from('withdrawals').insert({
        user_id: userId,
        amount: 5000,
        bank_name: 'TEST BANK',
        account_number: '1234567890',
        account_name: 'Test User'
    }).select();

    if (error) {
        console.error('Insert Error:', error);
    } else {
        console.log('✅ Withdrawal inserted successfully!');
        console.log('Check your Telegram! (If Webhook is configured)');
        console.log('Record:', data);
    }
}

testWithdrawal();

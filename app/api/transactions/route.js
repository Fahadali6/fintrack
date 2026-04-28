import { supabase } from '@/lib/supabase';

// GET /api/transactions — fetch all transactions ordered by date desc
export async function GET() {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}

// POST /api/transactions — create a new transaction
export async function POST(request) {
  const body = await request.json();
  const { account, type, amount, category, description, date } = body;

  if (!account || !type || !amount || !category || !description || !date) {
    return Response.json({ error: 'All fields are required.' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('transactions')
    .insert([{ account, type, amount: Number(amount), category, description, date }])
    .select()
    .single();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data, { status: 201 });
}

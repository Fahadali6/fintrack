import { supabase } from '@/lib/supabase';

// PATCH /api/transactions/[id] — update an existing transaction
export async function PATCH(request, { params }) {
  const { id } = params;
  const body = await request.json();
  const { account, type, amount, category, description, date } = body;

  const { data, error } = await supabase
    .from('transactions')
    .update({ account, type, amount: Number(amount), category, description, date })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}

// DELETE /api/transactions/[id] — delete a transaction
export async function DELETE(request, { params }) {
  const { id } = params;

  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ success: true });
}

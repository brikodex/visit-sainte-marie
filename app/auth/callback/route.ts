import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '../../../lib/supabase/server';

export async function GET(request: NextRequest) {
  const destination = request.nextUrl.searchParams.get('next');
  const next = destination?.startsWith('/') && !destination.startsWith('//') ? destination : '/admin';
  const code = request.nextUrl.searchParams.get('code');
  const supabase = await createSupabaseServerClient();
  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  }
  return NextResponse.redirect(new URL('/admin/login?auth=failed', request.url));
}

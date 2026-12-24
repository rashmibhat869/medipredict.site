const SUPABASE_URL = "https://YOUR_PROJECT_REF.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function requireAuth() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) {
    window.location.replace("index.html");
    return null;
  }
  const { data: doctor } = await sb
    .from("doctors")
    .select("doctor_id, doctor_name, username")
    .eq("auth_user_id", session.user.id)
    .single();
  if (!doctor) {
    await sb.auth.signOut();
    window.location.replace("index.html");
    return null;
  }
  return { session, doctor };
}

async function logout() {
  await sb.auth.signOut();
  window.location.replace("index.html");
}

const SUPABASE_URL = "https://kepzeehnxudlchbotted.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_LQ20xCM_bAxf2MW6F3h0LA_b2CTHdg0";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function getCurrentDoctor() {
  const { data: { session }, error: sessionError } = await sb.auth.getSession();
  if (sessionError || !session) return null;

  const { data: doctor, error: docError } = await sb
    .from("doctors")
    .select("doctor_id, doctor_name, username, auth_user_id")
    .eq("auth_user_id", session.user.id)
    .single();

  if (docError || !doctor) return null;
  return { session, doctor };
}

async function requireAuth() {
  const auth = await getCurrentDoctor();
  if (!auth) {
    window.location.replace("index.html");
    return null;
  }
  return auth;
}

async function logout() {
  await sb.auth.signOut();
  window.location.replace("index.html");
}

// IM BIG BEN — database connection. Fill these in from Supabase: Project Settings → API (or "Connect").
//   supabaseUrl     = Project URL,       e.g. https://abcdefghijklmnop.supabase.co
//   supabaseAnonKey = anon / public key  (a long text starting with eyJ…, or sb_publishable_…)
window.IM_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  // Leave as is. Only if creating an account says "Email address … is invalid": put a real domain the company owns
  // here (e.g. 'yourcompany.ph'). No email is ever sent to it; it is only the internal sign-in name.
  authEmailDomain: 'im-bigben.local',
};

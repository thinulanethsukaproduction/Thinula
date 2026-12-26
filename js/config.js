/* =====================================================================
   Thinula Nethsuka Production — Site & Supabase Configuration
   Paste your Supabase Project URL and public Anon Key below to enable
   live database sync & Admin Panel (admin.html).
   SECURITY: NEVER put your service_role secret key in this file!
   ===================================================================== */

window.TN_CONFIG = {
  WHATSAPP_NUMBER: '94706888055',
  DISPLAY_PHONE: '070 688 8055',
  EMAIL: 'info@thinulanethsukaproduction.lk', // Placeholder — replace with your real email
  INSTAGRAM_URL: 'https://instagram.com/thi.nula',
  FACEBOOK_URL: '',   // Add your Facebook URL when ready
  YOUTUBE_URL: '',    // Add your YouTube URL when ready
  TIKTOK_URL: '',     // Add your TikTok URL when ready

  // Supabase connection (leave blank to run in offline/static mode)
  SUPABASE_URL: '',       // e.g. 'https://your-project-id.supabase.co'
  SUPABASE_ANON_KEY: '',  // e.g. 'eyJhbGciOi...' (public anon key only)

  // Local fallback dates when Supabase is not connected yet (format: 'YYYY-MM-DD')
  FALLBACK_BOOKED_DATES: [],
  FALLBACK_TENTATIVE_DATES: []
};

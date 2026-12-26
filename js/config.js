/* =====================================================================
   Thinula Nethsuka Production — Site & Supabase Configuration
   Connected to live Supabase project.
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

  // Supabase connection (Live Sync & Admin Panel)
  SUPABASE_URL: 'https://ixfyfztdmldmptbuamml.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_scnlJyoWcL11YxAhnNsJcA_Mn8-v8pI',

  // Local fallback dates when Supabase is not connected yet (format: 'YYYY-MM-DD')
  FALLBACK_BOOKED_DATES: [],
  FALLBACK_TENTATIVE_DATES: []
};
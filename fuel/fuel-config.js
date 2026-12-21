/* © 2026 GoElev8.ai | Aaron Bryant. All rights reserved. Unauthorized use prohibited. */
/* ═══════════════════════════════════════════════════════════════════
   WILLPOWER FUEL — LINKS AND POLICY COPY

   The one place to change where the /fuel page sends people. Every plan
   button on /fuel/ reads its link from here (data-fuel-link="…").
   The plan links sign the member in, then go straight to Stripe Checkout.
   ═══════════════════════════════════════════════════════════════════ */
window.WPFF_FUEL = {
  APP_URL:       'https://fuel.willpowerfitnessfactory.com/fuel/',
  MONTHLY_URL:   'https://fuel.willpowerfitnessfactory.com/fuel/#plan=monthly',
  QUARTERLY_URL: 'https://fuel.willpowerfitnessfactory.com/fuel/#plan=quarterly',
  ANNUAL_URL:    'https://fuel.willpowerfitnessfactory.com/fuel/#plan=annual',

  // The Fuel app's own legal pages (served by the app on its domain).
  TERMS_URL:   'https://fuel.willpowerfitnessfactory.com/fuel/terms',
  PRIVACY_URL: 'https://fuel.willpowerfitnessfactory.com/fuel/privacy',

  // Shown under the plans. Aaron to confirm the wording.
  REFUND_POLICY_COPY: 'You keep access through the end of the period you paid for. Refunds are handled case by case.'
};

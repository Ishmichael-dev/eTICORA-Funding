/**
 * eTICORA Ltd — Funding & Support Page Configuration
 * ---------------------------------------------------------------------------
 * Edit the values in this file to update video embeds, account details,
 * exchange rate display, contact info, or social links without changing
 * any HTML or layout code.
 */

window.ETICORA_CONFIG = {
  company: {
    name: "eTICORA Ltd",
    brandName: "eTICORA",
    country: "Rwanda",
    website: "https://eticora.com",
    websiteDisplay: "eticora.com",
    tagline: "A New Era For Every Event.",
    email: "ishmichael@eticora.com",
    phoneDisplay: "0792002934",
    phoneInternational: "+250 792 002 934",
    phoneNote: "Calls only",
    // Enter your personal WhatsApp number below (e.g. "078XXXXXXX" for display and "25078XXXXXXX" for wa.me link).
    // Leave empty until added so visitors see a clear placeholder instead of a broken WhatsApp link.
    whatsappDisplay: "+250 781 131 270",
    whatsappNumber: "250781131270",
    whatsappPrefill:
      "Hello eTICORA Ltd, I would like to confirm or inquire about supporting the eTICORA project grant.",
    logoPath: "assets/eticora-logo.png",
    grantSummary:
      "Non-repayable financial grant supporting the development, operations and market expansion of eTICORA Ltd's event technology platform in Rwanda.",
  },

  funding: {
    totalRwf: 15000000,
    period: "Four months",
    periodShort: "4 Months",
    // Buy rate: 1 EUR = 1,596.89 RWF.
    // All underlying budget allocations and receiving accounts operate in RWF.
    eurToRwfRate: 1596.89,
    rateNote:
      "Indicative EUR figures are calculated at the buy rate of 1 EUR = 1,596.89 RWF. The official budget and receiving accounts operate in Rwandan Francs (RWF).",
    budgetItems: [
      {
        id: "working-capital",
        category: "Payout working capital",
        amountRwf: 5000000,
        color: "#22D3EE",
        description:
          "Supports the operational liquidity required to facilitate event-organizer payouts through our payment arrangements.",
      },
      {
        id: "marketing",
        category: "Marketing and advertising",
        amountRwf: 2000000,
        color: "#D4AF37",
        description:
          "Covers advertising, brand awareness, and acquiring event organizers and partners.",
      },
      {
        id: "perks",
        category: "Platform-sponsored perks",
        amountRwf: 3000000,
        color: "#38BDF8",
        description:
          "Incentives used to encourage ticket purchases, attendance, repeat participation, and referrals.",
      },
      {
        id: "salaries",
        category: "Salaries",
        amountRwf: 2000000,
        color: "#60A5FA",
        description:
          "Covers the personnel responsible for development, maintenance, and customer support.",
      },
      {
        id: "backup",
        category: "Backup fund",
        amountRwf: 2000000,
        color: "#94A3B8",
        description:
          "Provides a reserve for unexpected operational requirements.",
      },
      {
        id: "gas-fees",
        category: "Blockchain gas fees",
        amountRwf: 500000,
        color: "#A78BFA",
        description: "Covers blockchain transactions.",
      },
      {
        id: "infrastructure",
        category: "Infrastructure",
        amountRwf: 154000,
        color: "#34D399",
        description:
          "Covers hosting, cloud services, and technical infrastructure.",
      },
      {
        id: "customer-acquisition",
        category: "Customer acquisition activities",
        amountRwf: 346000,
        color: "#E05A5A",
        description:
          "Covers transportation, meetings, and other expenses associated with approaching event organizers and partners.",
      },
    ],
  },

  /**
   * Project Presentation Videos (2 Videos)
   * --------------------------------------
   * Paste a YouTube Unlisted/Public URL (e.g. "https://www.youtube.com/watch?v=VIDEO_ID"),
   * a Vimeo URL (e.g. "https://vimeo.com/VIDEO_ID"), or a direct compressed .mp4 path
   * (e.g. "assets/videos/overview.mp4") into `embedUrl`.
   */
  videos: [
    {
      id: "video-overview",
      badge: "01 · What eTICORA Is & The Problem",
      title: "What eTICORA Is & The Problem It Solves",
      duration: "Watch Video",
      description:
        "An introduction to eTICORA Ltd, the challenges in traditional event ticketing (counterfeit passes, scalping, gate delays, and lost post-event value), and how our platform solves them.",
      embedUrl: "https://youtube.com/shorts/aNC6ZBSdPh0?si=fXeyxUgsSFat_tAX",
    },
    {
      id: "video-budget",
      badge: "02 · Budget & Fund Allocation",
      title: "How the Funds Will Be Allocated",
      duration: "Watch Video",
      description:
        "A transparent walkthrough of our RWF 15,000,000 four-month funding requirement and how every allocation supports development, payouts, partnerships, and market entry.",
      embedUrl: "https://youtu.be/Nh2vGglId20?si=18fYVVsj2sirlJ_o",
    },
  ],

  /**
   * Verified Official Support Channels
   * ----------------------------------
   * Only verified channels provided by eTICORA Ltd are displayed.
   */
  channels: [
    {
      id: "bank-transfer",
      type: "Bank Transfer (Local & International Wire)",
      title: "Bank of Kigali — Current Account",
      badge: "Verified Bank Channel",
      note: "For European and international EUR transfers, instruct your bank to remit via SWIFT (BKIGRWRW) to the RWF account below. IBAN is not applicable in Rwanda.",
      fields: [
        { label: "Bank", value: "Bank of Kigali", copyable: false },
        { label: "Account Name", value: "eTICORA LTD", copyable: true },
        { label: "Account Number", value: "100258446326", copyable: true, mono: true },
        { label: "Account Type", value: "Current", copyable: false },
        { label: "Account Currency", value: "RWF", copyable: false },
        { label: "SWIFT Code", value: "BKIGRWRW", copyable: true, mono: true },
        { label: "IBAN", value: "N/A", copyable: false },
        {
          label: "Transfer Reference",
          value: "PROJECT GRANT – eTICORA LTD",
          copyable: true,
          highlight: true,
        },
      ],
    },
    {
      id: "mobile-money",
      type: "Mobile Money (Rwanda)",
      title: "MTN MoMo — Official Merchant & Number",
      badge: "Verified Mobile Money",
      note: "Available for instant RWF contributions within Rwanda or via supported mobile money remittance services.",
      fields: [
        { label: "Provider", value: "MTN MoMo", copyable: false },
        {
          label: "Registered Account Holder",
          value: "eTICORA LTD",
          copyable: true,
        },
        { label: "Phone Number", value: "0792111657", copyable: true, mono: true },
        { label: "Merchant Code", value: "79957", copyable: true, mono: true },
        { label: "Currency", value: "RWF", copyable: false },
        {
          label: "Payment Reference",
          value: "eTICORA PROJECT GRANT",
          copyable: true,
          highlight: true,
        },
      ],
    },
  ],

  /**
   * Social Media Links (Placeholders)
   * ---------------------------------
   * Add your official URLs when ready (e.g., "https://linkedin.com/company/eticora").
   * Leave `url: ""` to clearly indicate a placeholder rather than a broken link.
   */
  socialLinks: [
    { name: "LinkedIn", url: "", handle: "Placeholder — Add LinkedIn URL" },
    { name: "X (Twitter)", url: "", handle: "Placeholder — Add X URL" },
    { name: "Instagram", url: "", handle: "Placeholder — Add Instagram URL" },
    { name: "YouTube", url: "", handle: "Placeholder — Add YouTube URL" },
  ],
};

/* Store settings and defaults.
   Part of Theo Bampoe Market. Scripts load in this order: config.js, catalog.js, app.js, trends.js, mock.js, main.js.
   They share one global scope, so names defined in an earlier file can be used in a later one. */
/* ===================================================================
   STORE CONFIGURATION
   These are the defaults built into the app. The owner changes them from the Operator console
   (lock icon) and publishes them through the owner backend, which overrides these values for
   every visitor. Default operator PIN on a new device: 1234.
   =================================================================== */
/* Optional: a catalog baked into the code (same shape as Operator → Publish & app → Copy catalog).
   Leave null when the owner backend is in use. */
const SAVED_CATALOG = null;

const DEFAULT_SETTINGS = {
  storeName: "Theo Bampoe Market",
  tagline: "Study guides, music, faith and growth resources in one marketplace.",
  owner: "Theo Bampoe",
  currency: "GH₵",
  bankName: "[Your bank name]",
  accountName: "[Account name]",
  accountNumber: "[Account number]",
  branch: "[Branch]",
  momoNetwork: "MTN Mobile Money",
  momoNumber: "[MoMo number]",
  momoName: "[MoMo account name]",
  paystackLink: "",             // optional: a Paystack payment page link
  whatsapp: "[WhatsApp number]",
  email: "[Your email address]",
  deliveryTime: "within 24 hours of payment confirmation",
  pin: "1234",
  formEndpoint: "",             // optional: Formspree / Google Apps Script URL that receives orders and applications
  aiEndpoint: "",               // optional: your own server URL that answers Ask AI questions with a real AI model
  backendUrl: "",               // the owner backend's Web app URL (backend/Code.gs). Public; not a secret. Never put the owner key here.
  tiers: [
    { id:"starter", name:"Starter", fee:200, commission:15, perks:"Up to 3 products, standard listing, monthly sales report" },
    { id:"growth",  name:"Growth",  fee:500, commission:10, perks:"Up to 10 products, partner badge, featured once a month" },
    { id:"premium", name:"Premium", fee:1000, commission:7, perks:"Unlimited products, homepage feature, promotion on social channels" }
  ]
};


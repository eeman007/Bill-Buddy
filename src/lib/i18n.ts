import type { ChargeCategory, Language } from "../types/bill";

export const COPY = {
  en: {
    brand: "Bill Buddy",
    langEnglish: "English",
    langUrdu: "اردو",

    // Hero
    heroHeadline: "Understand your electricity bill in seconds",
    heroSubtitle:
      "Get simple English and Urdu explanations, clear charge breakdowns, and practical saving tips for your home.",
    dropTitle: "Upload your electricity bill photo",
    dropHint: "Clear JPG, PNG, or WebP photo · Drag & drop here or use the buttons below",
    uploadButton: "Upload Bill Photo",
    takePhotoButton: "Take Photo",
    trySampleButton: "Try Sample Bill",
    sampleHelper: "Want to see how it works first?",

    // 3-Step Mini-Guide
    steps: [
      { title: "1. Upload Photo", desc: "Snap or choose a clear bill photo" },
      { title: "2. AI Reads Bill", desc: "Checks units, dates, and charges" },
      { title: "3. Easy Explanation", desc: "Simple summary & saving tips" },
    ],

    privacyBadge: "Photos are only used to explain your bill — never saved.",

    // Analyzing state
    analyzingTitle: "Looking closely at your bill",
    analyzingSubtitle: "This usually takes just a few seconds. Please keep this page open.",
    analyzingMessages: [
      "Reading your bill photo...",
      "Checking units and main charges...",
      "Preparing your simple explanation...",
    ],
    cancelButton: "Cancel",

    // Error / Non-bill state
    errorDefaultTitle: "We couldn't read this photo clearly",
    errorDefaultMessage:
      "Please try uploading a clearer, well-lit photo showing the full front page of your electricity bill.",
    errorTipHeading: "Quick tips for a better photo",
    errorTips: [
      "Lay the bill flat in bright daylight or under a steady room light.",
      "Hold the phone straight above the bill so numbers stay sharp.",
      "Make sure the total amount, due date, and units are inside the frame.",
    ],
    tryAnotherButton: "Try Another Photo",
    backHomeButton: "Back to Home",

    // Dashboard top actions
    uploadAnother: "Upload Another Bill",
    viewOriginal: "View Original Bill",
    sampleNotice: "Sample bill preview",
    sampleTag: "Sample",

    // 3 Hero Summary Cards
    amountToPayLabel: "Amount to Pay",
    afterDueDateLabel: "After due date",
    dueDateLabel: "Due Date",
    dueDateReminder: "Pay on time to avoid late fees",
    unitsUsedLabel: "Units Used",
    kwhUnit: "kWh",
    notVisible: "Not clearly visible",
    currency: "Rs.",
    consumerLabel: "Name",
    refLabel: "Ref No.",

    // Why Callout
    whyTitle: "Why is my bill this amount?",

    // Charges Breakdown
    breakdownTitle: "Main Charges Breakdown",
    breakdownSubtitle: "See where your money goes across each section of the bill.",
    noBreakdownData: "Individual charge amounts were not clearly visible on this photo.",
    otherRowHint: "Tap any row to show or hide its plain-language meaning.",
    categoryLabels: {
      energy: "Electricity Cost",
      fpa: "Fuel & Tariff Adj.",
      taxes: "Taxes & Duties",
      other: "Other Fees",
    } as Record<ChargeCategory, string>,

    // Tips
    tipsTitle: "Electricity-Saving Tips",
    tipsSubtitle: "Simple daily steps tailored to help lower your next bill.",

    // Ask a Question
    askTitle: "Ask a Question",
    askSubtitle: "Confused about a charge, tax, or due date? Ask in simple English or Urdu.",
    inputPlaceholder: "Type your question about this bill...",
    sendButton: "Send",
    thinkingAnswer: "Writing a simple answer...",
    chatErrorPrefix: "Could not answer right now.",
    defaultSuggestions: [
      "Why is my bill higher this month?",
      "What is Fuel Price Adjustment?",
      "How much extra if I pay late?",
      "How can we reduce units next month?",
    ],

    // Zoom modal
    modalTitle: "Original Bill Photo",
    closeModal: "Close",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    resetZoom: "Reset",

    // Footer disclaimer
    footerDisclaimer:
      "Bill Buddy helps explain your bill in plain language. Please double-check the final amount, reference number, and due date on your original printed bill before paying.",
    footerPrivacy: "Your photo is processed only for this session and is never stored.",
  },
  ur: {
    brand: "Bill Buddy",
    langEnglish: "English",
    langUrdu: "اردو",

    // Hero
    heroHeadline: "اپنا بجلی کا بل آسانی سے سمجھیں",
    heroSubtitle:
      "سادہ اردو اور انگریزی میں بل کی تفصیل، ہر چارج کی وضاحت، اور بجلی بچانے کے مفید طریقے جانیں۔",
    dropTitle: "بجلی کے بل کی تصویر اپ لوڈ کریں",
    dropHint: "صاف JPG، PNG یا WebP تصویر · یہاں چھوڑیں یا نیچے بٹن دبائیں",
    uploadButton: "بل کی تصویر اپ لوڈ کریں",
    takePhotoButton: "تصویر لیں",
    trySampleButton: "نمونہ بل دیکھیں",
    sampleHelper: "پہلے دیکھنا چاہتے ہیں یہ کیسے کام کرتا ہے؟",

    // 3-Step Mini-Guide
    steps: [
      { title: "1. تصویر اپ لوڈ کریں", desc: "بل کی صاف تصویر لیں یا منتخب کریں" },
      { title: "2. AI بل پڑھتا ہے", desc: "یونٹس، تاریخ اور چارجز دیکھتا ہے" },
      { title: "3. آسان وضاحت", desc: "سادہ خلاصہ اور بچت کے طریقے" },
    ],

    privacyBadge: "آپ کی تصویر صرف بل سمجھانے کے لیے استعمال ہوتی ہے — کبھی محفوظ نہیں کی جاتی۔",

    // Analyzing state
    analyzingTitle: "آپ کا بل غور سے پڑھا جا رہا ہے",
    analyzingSubtitle: "اس میں عموماً صرف چند سیکنڈ لگتے ہیں۔ براہ کرم اسی صفحے پر رہیں۔",
    analyzingMessages: [
      "آپ کے بل کی تصویر پڑھی جا رہی ہے...",
      "یونٹس اور اہم چارجز چیک کیے جا رہے ہیں...",
      "آپ کے لیے آسان وضاحت تیار کی جا رہی ہے...",
    ],
    cancelButton: "منسوخ کریں",

    // Error / Non-bill state
    errorDefaultTitle: "یہ تصویر صاف پڑھنا مشکل ہے",
    errorDefaultMessage:
      "براہ کرم اچھی روشنی میں بل کے پورے سامنے والے صفحے کی صاف تصویر دوبارہ اپ لوڈ کریں۔",
    errorTipHeading: "صاف تصویر لینے کے لیے آسان مشورے",
    errorTips: [
      "بل کو سیدھی جگہ پر رکھیں اور اچھی روشنی میں تصویر لیں۔",
      "موبائل بالکل سیدھا اوپر رکھیں تاکہ نمبر واضح نظر آئیں۔",
      "یقینی بنائیں کہ کل رقم، آخری تاریخ اور یونٹس تصویر میں پورے آئیں۔",
    ],
    tryAnotherButton: "دوسری تصویر آزمائیں",
    backHomeButton: "واپس جائیں",

    // Dashboard top actions
    uploadAnother: "دوسرا بل اپ لوڈ کریں",
    viewOriginal: "اصل بل دیکھیں",
    sampleNotice: "نمونہ بل کا جائزہ",
    sampleTag: "نمونہ",

    // 3 Hero Summary Cards
    amountToPayLabel: "ادا کرنے کی رقم",
    afterDueDateLabel: "آخری تاریخ کے بعد",
    dueDateLabel: "آخری تاریخ",
    dueDateReminder: "اضافی چارج سے بچنے کے لیے وقت پر ادائیگی کریں",
    unitsUsedLabel: "استعمال شدہ یونٹس",
    kwhUnit: "یونٹ (kWh)",
    notVisible: "واضح نظر نہیں آ رہا",
    currency: "روپے",
    consumerLabel: "نام",
    refLabel: "ریفرنس نمبر",

    // Why Callout
    whyTitle: "میرا بل اتنا کیوں آیا؟",

    // Charges Breakdown
    breakdownTitle: "اہم چارجز کی تفصیل",
    breakdownSubtitle: "دیکھیں آپ کے بل کی رقم کن کن حصوں میں تقسیم ہوئی ہے۔",
    noBreakdownData: "اس تصویر میں الگ الگ چارجز کی رقم واضح طور پر نظر نہیں آئی۔",
    otherRowHint: "آسان وضاحت دیکھنے یا چھپانے کے لیے کسی بھی لائن کو دبائیں۔",
    categoryLabels: {
      energy: "بجلی کی اصل قیمت",
      fpa: "فیول اور ٹیرف ایڈجسٹمنٹ",
      taxes: "ٹیکس اور ڈیوٹیز",
      other: "دیگر فیسیں",
    } as Record<ChargeCategory, string>,

    // Tips
    tipsTitle: "بجلی بچانے کے طریقے",
    tipsSubtitle: "اگلا بل کم کرنے کے لیے روزمرہ کے آسان اقدامات۔",

    // Ask a Question
    askTitle: "سوال پوچھیں",
    askSubtitle: "کسی چارج، ٹیکس یا آخری تاریخ کے بارے میں کچھ سمجھنا ہو تو سادہ اردو یا انگریزی میں پوچھیں۔",
    inputPlaceholder: "اپنے بل کے بارے میں سوال لکھیں...",
    sendButton: "بھیجیں",
    thinkingAnswer: "آسان جواب تیار کیا جا رہا ہے...",
    chatErrorPrefix: "ابھی جواب دینے میں مسئلہ پیش آیا۔",
    defaultSuggestions: [
      "اس مہینے بل زیادہ کیوں آیا ہے؟",
      "فیول پرائس ایڈجسٹمنٹ کیا ہوتا ہے؟",
      "دیر سے بل بھرنے پر کتنا اضافہ ہوگا؟",
      "اگلے مہینے یونٹس کیسے کم کریں؟",
    ],

    // Zoom modal
    modalTitle: "بل کی اصل تصویر",
    closeModal: "بند کریں",
    zoomIn: "بڑا کریں",
    zoomOut: "چھوٹا کریں",
    resetZoom: "اصل سائز",

    // Footer disclaimer
    footerDisclaimer:
      "Bill Buddy آپ کے بل کو آسان الفاظ میں سمجھنے میں مدد دیتا ہے۔ ادائیگی سے پہلے براہ کرم اصل کاغذی بل پر کل رقم، ریفرنس نمبر اور آخری تاریخ ضرور چیک کر لیں۔",
    footerPrivacy: "آپ کی تصویر صرف اسی سیشن کے لیے استعمال ہوتی ہے اور کبھی محفوظ نہیں کی جاتی۔",
  },
};

export function getCopy(lang: Language) {
  return COPY[lang];
}

export function formatPKR(value: number, lang: Language): string {
  const formatted = new Intl.NumberFormat("en-PK").format(Math.round(value));
  return lang === "ur" ? `${formatted} روپے` : `Rs. ${formatted}`;
}

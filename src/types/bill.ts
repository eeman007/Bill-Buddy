export type Language = "en" | "ur";

export type ChargeCategory = "energy" | "fpa" | "taxes" | "other";

export interface BilingualText {
  en: string;
  ur: string;
}

export interface BillCharge {
  id: string;
  category: ChargeCategory;
  label: BilingualText;
  amount: number | null;
  isReadable: boolean;
  explanation: BilingualText;
}

export interface BillTip {
  title: BilingualText;
  description: BilingualText;
}

export interface BillAnalysis {
  isBill: boolean;
  unreadableReason: BilingualText;
  utilityName: string;
  billingMonth: BilingualText;
  consumerName: string;
  referenceNumber: string;
  amountToPay: number | null;
  amountAfterDueDate: number | null;
  dueDate: BilingualText;
  unitsUsed: number | null;
  tariffLabel: BilingualText;
  whyThisAmount: BilingualText;
  charges: BillCharge[];
  tips: BillTip[];
  suggestedQuestions: BilingualText[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  language: Language;
}

export type AppView = "idle" | "analyzing" | "results" | "error";

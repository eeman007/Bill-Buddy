import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import type { BillAnalysis, ChatMessage, Language } from "../types/bill";
import { getCopy } from "../lib/i18n";

interface AskQuestionProps {
  language: Language;
  billData: BillAnalysis;
}

export function AskQuestion({ language, billData }: AskQuestionProps) {
  const copy = getCopy(language);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0 || isSending) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages.length, isSending]);

  const suggestions =
    billData.suggestedQuestions && billData.suggestedQuestions.length > 0
      ? billData.suggestedQuestions.map((q) => q[language] || q.en)
      : copy.defaultSuggestions;

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isSending) return;

    setErrorMsg(null);
    setInputValue("");

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: question,
      language,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setIsSending(true);

    try {
      const response = await fetch("/api/ask-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          billData,
          language,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || copy.chatErrorPrefix);
      }

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: String(data.answer || ""),
        language,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : copy.chatErrorPrefix);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(inputValue);
  };

  return (
    <section className="rounded-2xl border border-[#E5EAE7] bg-white p-5 shadow-[0_2px_12px_rgba(17,24,39,0.03)] sm:p-7">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#0F766E]">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-[#111827]">{copy.askTitle}</h2>
          <p className="mt-1 text-sm text-[#4B5563] sm:text-[15px]">
            {copy.askSubtitle}
          </p>
        </div>
      </div>

      {/* Tappable Suggestion Chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {suggestions.map((chip) => (
          <button
            key={chip}
            type="button"
            disabled={isSending}
            onClick={() => sendQuestion(chip)}
            className="min-h-[44px] rounded-full border border-[#E5EAE7] bg-[#F6F8F7] px-4 py-2 text-start text-sm font-medium text-[#111827] transition-all duration-150 hover:border-[#0F766E]/45 hover:bg-[#F0FDFA] hover:text-[#0F766E] active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Chat Bubbles */}
      {(messages.length > 0 || isSending) && (
        <div
          aria-live="polite"
          className="mt-6 space-y-3.5 rounded-2xl border border-[#E5EAE7] bg-[#F6F8F7] p-4 sm:p-5"
        >
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`animate-fade-in flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed sm:max-w-[78%] ${
                    isUser
                      ? "bg-[#0F766E] font-medium text-white rounded-ee-md"
                      : "border border-[#E5EAE7] bg-white text-[#111827] rounded-es-md shadow-xs"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2.5 rounded-2xl rounded-es-md border border-[#E5EAE7] bg-white px-4 py-3 text-sm font-medium text-[#4B5563]">
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#0F766E]" />
                <span>{copy.thinkingAnswer}</span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-[#FDE68A] bg-[#FEF3C7] px-4 py-3 text-sm font-medium text-[#92400E]"
        >
          {errorMsg}
        </div>
      )}

      {/* Clean Input Bar */}
      <form onSubmit={handleSubmit} className="mt-5 flex items-center gap-2.5">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={copy.inputPlaceholder}
          disabled={isSending}
          maxLength={600}
          className="min-h-[48px] flex-1 rounded-xl border border-[#E5EAE7] bg-[#F6F8F7] px-4 text-[15px] text-[#111827] placeholder:text-[#6B7280] transition-colors focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isSending || !inputValue.trim()}
          aria-label={copy.sendButton}
          className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 text-sm font-semibold text-white transition-all hover:bg-[#0D635C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:px-5"
        >
          <Send className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
          <span className="hidden sm:inline">{copy.sendButton}</span>
        </button>
      </form>
    </section>
  );
}

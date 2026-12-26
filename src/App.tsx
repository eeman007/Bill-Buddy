import { useEffect, useRef, useState } from "react";
import type { AppView, BillAnalysis, Language } from "./types/bill";
import { Header } from "./components/Header";
import { HeroUpload } from "./components/HeroUpload";
import { AnalyzingState } from "./components/AnalyzingState";
import { ResultsDashboard } from "./components/ResultsDashboard";
import { ErrorState } from "./components/ErrorState";
import { prepareBillImage, validateImageFile } from "./lib/imageUtils";
import { generateSampleBillDataUrl } from "./lib/sampleBill";
import { getCopy } from "./lib/i18n";

const LANG_STORAGE_KEY = "bill_buddy_lang";

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "ur" ? "ur" : "en";
  } catch {
    return "en";
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [view, setView] = useState<AppView>("idle");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [billData, setBillData] = useState<BillAnalysis | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [uploadError, setUploadError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  // Sync HTML dir and lang attributes whenever language changes
  useEffect(() => {
    const dir = language === "ur" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [language]);

  // Abort any in-flight request on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const analyzePreparedImage = async (
    payload: { dataUrl: string; base64: string; mimeType: string },
    sampleFlag: boolean,
  ) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setUploadError(null);
    setErrorMessage("");
    setImageUrl(payload.dataUrl);
    setIsSample(sampleFlag);
    setBillData(null);
    setView("analyzing");
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const response = await fetch("/api/analyze-bill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: payload.base64,
          mimeType: payload.mimeType,
        }),
        signal: controller.signal,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || getCopy(language).errorDefaultMessage);
      }

      const result = data as BillAnalysis;
      if (!result.isBill) {
        const reason =
          result.unreadableReason?.[language] ||
          result.unreadableReason?.en ||
          getCopy(language).errorDefaultMessage;
        setErrorMessage(reason);
        setView("error");
        return;
      }

      setBillData(result);
      setView("results");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setView("idle");
        return;
      }
      setErrorMessage(
        err instanceof Error ? err.message : getCopy(language).errorDefaultMessage,
      );
      setView("error");
    }
  };

  const handleFileSelected = async (file: File) => {
    const validationErr = validateImageFile(file);
    if (validationErr) {
      setUploadError(validationErr);
      return;
    }

    try {
      const prepared = await prepareBillImage(file);
      await analyzePreparedImage(prepared, false);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : getCopy(language).errorDefaultMessage,
      );
    }
  };

  const handleTrySample = async () => {
    try {
      const sample = generateSampleBillDataUrl();
      await analyzePreparedImage(sample, true);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : getCopy(language).errorDefaultMessage,
      );
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setView("idle");
    setBillData(null);
    setImageUrl(null);
    setIsSample(false);
    setErrorMessage("");
    setUploadError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      dir={language === "ur" ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col bg-[#F6F8F7] text-[#111827] transition-colors"
    >
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onLogoClick={handleReset}
      />

      <main key={view} className="animate-fade-in flex-1">
        {view === "idle" && (
          <HeroUpload
            language={language}
            onFileSelected={handleFileSelected}
            onTrySample={handleTrySample}
            uploadError={uploadError}
          />
        )}

        {view === "analyzing" && (
          <AnalyzingState
            language={language}
            imageUrl={imageUrl}
            onCancel={handleReset}
          />
        )}

        {view === "results" && billData && (
          <ResultsDashboard
            language={language}
            billData={billData}
            imageUrl={imageUrl}
            isSample={isSample}
            onUploadAnother={handleReset}
          />
        )}

        {view === "error" && (
          <ErrorState
            language={language}
            message={errorMessage}
            imageUrl={imageUrl}
            onTryAnother={handleReset}
            onBackHome={handleReset}
          />
        )}
      </main>
    </div>
  );
}

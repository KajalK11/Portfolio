import { useCallback, useEffect, useState } from "react";
import { HiDownload, HiExclamationCircle } from "react-icons/hi";
import { personalInfo } from "../../data/portfolioData";
import Button from "./Button";
import FormNotification from "./FormNotification";

const RESUME_URL = personalInfo.resumePath;
const RESUME_FILENAME = personalInfo.resumeFilename;

export default function ResumeDownloadButton({ variant = "primary", className = "" }) {
  const [status, setStatus] = useState("idle"); // idle | checking | ready | missing
  const [notice, setNotice] = useState("");

  const verifyResume = useCallback(async () => {
    setStatus("checking");
    try {
      const response = await fetch(RESUME_URL, { method: "HEAD" });
      const contentLength = response.headers.get("content-length");
      const isPdf =
        response.ok &&
        (response.headers.get("content-type")?.includes("pdf") ||
          RESUME_URL.endsWith(".pdf"));
      const hasBody =
        !contentLength || Number.parseInt(contentLength, 10) > 500;

      if (isPdf && hasBody) {
        setStatus("ready");
        setNotice("");
      } else {
        setStatus("missing");
      }
    } catch {
      setStatus("missing");
    }
  }, []);

  useEffect(() => {
    verifyResume();
  }, [verifyResume]);

  const handleDownload = async (e) => {
    if (status === "missing") {
      e.preventDefault();
      setNotice(
        "Resume file is unavailable. Add your PDF to public/assets/resume/Kajal_Katiyar_Resume.pdf",
      );
      return;
    }

    if (status === "checking") {
      e.preventDefault();
      return;
    }

    try {
      const response = await fetch(RESUME_URL);
      if (!response.ok) throw new Error("Not found");
      const blob = await response.blob();
      if (blob.size < 500) throw new Error("Empty file");

      e.preventDefault();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = RESUME_FILENAME;
      anchor.rel = "noopener";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch {
      e.preventDefault();
      setStatus("missing");
      setNotice(
        "Could not download the resume. Ensure public/assets/resume/Kajal_Katiyar_Resume.pdf exists.",
      );
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 lg:items-start">
      <Button
        onClick={handleDownload}
        variant={variant}
        className={className}
        disabled={status === "checking"}
        aria-label="Download resume PDF"
      >
        <HiDownload size={18} />
        {status === "checking" ? "Checking resume…" : "Download Resume"}
      </Button>
      {notice && (
        <FormNotification
          type="error"
          message={notice}
          onDismiss={() => setNotice("")}
        />
      )}
      {status === "missing" && !notice && (
        <p className="flex max-w-sm items-start gap-2 text-xs text-amber-400/90">
          <HiExclamationCircle className="mt-0.5 shrink-0" size={14} />
          Resume PDF missing. Run npm run generate-resume or add your file to
          public/assets/resume/.
        </p>
      )}
    </div>
  );
}

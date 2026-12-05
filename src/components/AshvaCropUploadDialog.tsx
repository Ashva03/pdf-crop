"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styled, { keyframes } from "styled-components";
import {
  ArrowRight,
  FileText,
  Sparkles,
  UploadCloud,
  X,
  Zap,
} from "lucide-react";
import { getAshvaCropTarget } from "@/lib/promoTarget";

const UPLOAD_PROMPT_SESSION_KEY = "ashva_upload_prompt_shown";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const popIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2100;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  animation: ${fadeIn} 0.18s ease-out;
`;

const DialogCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 460px;
  max-height: calc(100vh - 2.5rem);
  overflow-y: auto;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 24px 50px -12px rgba(15, 23, 42, 0.48);
  border: 1px solid rgba(167, 243, 208, 0.7);
  animation: ${popIn} 0.2s ease-out;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #064e3b 0%, #047857 55%, #059669 100%);
  color: #ffffff;
  padding: 1.35rem 2.75rem 1.25rem 1.45rem;
  position: relative;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  width: 30px;
  height: 30px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ecfdf5;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  margin-bottom: 0.55rem;
`;

const Title = styled.h2`
  font-size: 1.28rem;
  font-weight: 800;
  line-height: 1.28;
  margin: 0 0 0.35rem;
  color: #ffffff;
`;

const Subtitle = styled.p`
  font-size: 0.875rem;
  line-height: 1.45;
  color: #d1fae5;
  margin: 0;
`;

const Body = styled.div`
  padding: 1.3rem 1.45rem 1.45rem;
`;

const FileBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 0.55rem 0.8rem;
  margin-bottom: 0.95rem;
  font-size: 0.82rem;
  color: #334155;

  span {
    font-weight: 600;
    color: #0f172a;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const DestinationBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  border-radius: 10px;
  padding: 0.65rem 0.9rem;
  margin-bottom: 1rem;
`;

const DestinationUrl = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.8rem;
  font-weight: 700;
  color: #065f46;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const BenefitRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.86rem;
  color: #334155;
  line-height: 1.45;
  margin-bottom: 1.2rem;

  strong {
    color: #0f172a;
  }
`;

const ButtonStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const PrimarySwitchButton = styled.a`
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #ffffff;
  font-weight: 800;
  font-size: 0.96rem;
  padding: 0.9rem 1.2rem;
  border-radius: 12px;
  text-decoration: none;
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.34);
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    background: linear-gradient(135deg, #059669 0%, #047857 100%);
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(16, 185, 129, 0.44);
  }
`;

const SecondaryContinueButton = styled.button`
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.72rem 1rem;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #475569;
  font-weight: 600;
  font-size: 0.86rem;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: #f1f5f9;
    color: #0f172a;
  }
`;

function isPdfInput(input: HTMLInputElement): boolean {
  const accept = (input.getAttribute("accept") || "").toLowerCase();
  const id = (input.id || "").toLowerCase();
  return accept.includes("pdf") || id.includes("pdf");
}

function findPdfInputFromTarget(target: EventTarget | null): HTMLInputElement | null {
  if (!(target instanceof HTMLElement)) return null;
  if (target instanceof HTMLInputElement && target.type === "file") {
    return isPdfInput(target) ? target : null;
  }

  let current: HTMLElement | null = target;
  for (let depth = 0; depth < 6 && current; depth++) {
    const candidate = current.querySelector<HTMLInputElement>('input[type="file"]');
    if (candidate && isPdfInput(candidate)) {
      return candidate;
    }
    current = current.parentElement;
  }
  return null;
}

function markUploadPromptShown() {
  try {
    sessionStorage.setItem(UPLOAD_PROMPT_SESSION_KEY, "1");
  } catch {
    // Ignore storage access errors
  }
}

function hasShownUploadPrompt(): boolean {
  try {
    return sessionStorage.getItem(UPLOAD_PROMPT_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export default function AshvaCropUploadDialog() {
  const pathname = usePathname();
  const target = getAshvaCropTarget(pathname);

  const [isOpen, setIsOpen] = useState(false);
  const [droppedFileName, setDroppedFileName] = useState<string | null>(null);

  const allowNextClickRef = useRef(false);
  const pendingActionRef = useRef<(() => void) | null>(null);

  const handleContinueOnCurrentSite = useCallback(() => {
    markUploadPromptShown();
    const action = pendingActionRef.current;
    pendingActionRef.current = null;
    setIsOpen(false);
    setDroppedFileName(null);
    if (action) {
      action();
    }
  }, []);

  const handleDismissOnly = useCallback(() => {
    markUploadPromptShown();
    pendingActionRef.current = null;
    setIsOpen(false);
    setDroppedFileName(null);
  }, []);

  const handleSwitchToNewSite = useCallback(() => {
    markUploadPromptShown();
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (!(event.target instanceof HTMLInputElement)) return;
      const inputEl = event.target;
      if (inputEl.type !== "file" || !isPdfInput(inputEl)) return;

      if (allowNextClickRef.current) {
        allowNextClickRef.current = false;
        return;
      }

      if (hasShownUploadPrompt()) return;

      event.preventDefault();
      event.stopPropagation();

      setDroppedFileName(null);
      pendingActionRef.current = () => {
        allowNextClickRef.current = true;
        inputEl.click();
      };
      setIsOpen(true);
    };

    const handleDocumentDrop = (event: DragEvent) => {
      if (hasShownUploadPrompt()) return;

      const files = Array.from(event.dataTransfer?.files || []);
      if (files.length === 0) return;

      const hasPdf = files.some(
        (file) =>
          file.type === "application/pdf" ||
          file.name.toLowerCase().endsWith(".pdf")
      );
      if (!hasPdf) return;

      const inputEl = findPdfInputFromTarget(event.target);
      if (!inputEl) return;

      event.preventDefault();
      event.stopPropagation();

      setDroppedFileName(files[0]?.name || null);
      pendingActionRef.current = () => {
        try {
          const dt = new DataTransfer();
          files.forEach((file) => dt.items.add(file));
          inputEl.files = dt.files;
          inputEl.dispatchEvent(new Event("change", { bubbles: true }));
        } catch {
          // Fallback to opening picker if DataTransfer assignment is unsupported
          allowNextClickRef.current = true;
          inputEl.click();
        }
      };
      setIsOpen(true);
    };

    document.addEventListener("click", handleDocumentClick, true);
    document.addEventListener("drop", handleDocumentDrop, true);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      document.removeEventListener("drop", handleDocumentDrop, true);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleDismissOnly();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleDismissOnly]);

  if (!isOpen) return null;

  return (
    <Backdrop
      role="dialog"
      aria-modal="true"
      aria-labelledby="ashva-upload-dialog-title"
      onClick={handleDismissOnly}
    >
      <DialogCard onClick={(e) => e.stopPropagation()}>
        <Header>
          <CloseBtn
            type="button"
            aria-label="Close upload prompt"
            onClick={handleDismissOnly}
          >
            <X size={16} />
          </CloseBtn>
          <Badge>
            <Sparkles size={11} />
            Faster Upgraded Site Available
          </Badge>
          <Title id="ashva-upload-dialog-title">
            Process Your PDF Faster on Ashva Crop
          </Title>
          <Subtitle>
            Switch to our upgraded tool for quicker 4×6 thermal cropping, or continue uploading on this site.
          </Subtitle>
        </Header>

        <Body>
          {droppedFileName && (
            <FileBadge>
              <FileText size={15} color="#4f46e5" style={{ flexShrink: 0 }} />
              <span>Ready: {droppedFileName}</span>
            </FileBadge>
          )}

          <DestinationBox>
            <DestinationUrl>{target.displayPath}</DestinationUrl>
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                color: "#047857",
                whiteSpace: "nowrap",
              }}
            >
              Recommended
            </span>
          </DestinationBox>

          <BenefitRow>
            <Zap
              size={17}
              color="#059669"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <span>
              <strong>{target.label}</strong> on <strong>crop.ashvainfo.co.in</strong> offers cleaner A4-to-4×6 presets, Meesho invoice separation & instant browser processing.
            </span>
          </BenefitRow>

          <ButtonStack>
            <PrimarySwitchButton
              href={target.url}
              onClick={handleSwitchToNewSite}
            >
              Switch to crop.ashvainfo.co.in
              <ArrowRight size={18} />
            </PrimarySwitchButton>

            <SecondaryContinueButton
              type="button"
              onClick={handleContinueOnCurrentSite}
            >
              <UploadCloud size={15} />
              Continue Upload on This Site
            </SecondaryContinueButton>
          </ButtonStack>
        </Body>
      </DialogCard>
    </Backdrop>
  );
}

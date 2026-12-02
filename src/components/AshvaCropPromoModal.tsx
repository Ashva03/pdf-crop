"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styled, { keyframes } from "styled-components";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  X,
} from "lucide-react";
import { getAshvaCropTarget } from "@/lib/promoTarget";

const STORAGE_KEY = "ashva_crop_modal_dismissed";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  animation: ${fadeIn} 0.2s ease-out;
`;

const ModalCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 470px;
  max-height: calc(100vh - 2.5rem);
  overflow-y: auto;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.45);
  border: 1px solid rgba(199, 210, 254, 0.5);
  animation: ${slideUp} 0.22s ease-out;
`;

const ModalHeader = styled.div`
  background: linear-gradient(135deg, #1e1b4b 0%, #3730a3 60%, #4f46e5 100%);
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
  border: 1px solid rgba(255, 255, 255, 0.24);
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

const HeaderBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: rgba(16, 185, 129, 0.22);
  border: 1px solid rgba(110, 231, 183, 0.45);
  color: #6ee7b7;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.22rem 0.65rem;
  border-radius: 9999px;
  margin-bottom: 0.6rem;
`;

const HeaderTitle = styled.h2`
  font-size: 1.28rem;
  font-weight: 800;
  line-height: 1.28;
  margin: 0 0 0.35rem;
  color: #ffffff;
`;

const HeaderSub = styled.p`
  font-size: 0.875rem;
  line-height: 1.45;
  color: #c7d2fe;
  margin: 0;
`;

const ModalBody = styled.div`
  padding: 1.25rem 1.45rem 1.4rem;
`;

const UrlLinkBox = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  border-radius: 10px;
  padding: 0.65rem 0.9rem;
  margin-bottom: 1rem;
  text-decoration: none;
  transition: border-color 0.15s ease, background 0.15s ease;

  &:hover {
    background: #d1fae5;
    border-color: #34d399;
  }
`;

const UrlText = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.8rem;
  font-weight: 700;
  color: #065f46;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.86rem;
  color: #334155;
  line-height: 1.4;

  strong {
    color: #0f172a;
  }
`;

const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;

  @media (max-width: 460px) {
    flex-direction: column;
  }
`;

const PrimaryAction = styled.a`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.9rem;
  padding: 0.78rem 1.1rem;
  border-radius: 10px;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.28);
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    background: linear-gradient(135deg, #059669 0%, #047857 100%);
    transform: translateY(-1px);
  }

  @media (max-width: 460px) {
    width: 100%;
  }
`;

const SecondaryAction = styled.button`
  padding: 0.78rem 1rem;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #475569;
  font-weight: 600;
  font-size: 0.86rem;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: #e2e8f0;
    color: #0f172a;
  }

  @media (max-width: 460px) {
    width: 100%;
  }
`;

export default function AshvaCropPromoModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const target = getAshvaCropTarget(pathname);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      dismissed = false;
    }

    if (dismissed) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 550);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  if (!isOpen) return null;

  return (
    <Backdrop
      role="dialog"
      aria-modal="true"
      aria-labelledby="ashva-promo-modal-title"
      onClick={handleClose}
    >
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <CloseBtn
            type="button"
            aria-label="Close popup"
            onClick={handleClose}
          >
            <X size={16} />
          </CloseBtn>
          <HeaderBadge>
            <Sparkles size={11} />
            Upgraded Tool · Ashva Crop
          </HeaderBadge>
          <HeaderTitle id="ashva-promo-modal-title">
            Try {target.label} on Ashva Crop
          </HeaderTitle>
          <HeaderSub>{target.bannerText}.</HeaderSub>
        </ModalHeader>

        <ModalBody>
          <UrlLinkBox
            href={target.url}
            target="_blank"
            rel="noopener"
            onClick={handleClose}
          >
            <UrlText>{target.displayPath}</UrlText>
            <ExternalLink size={15} color="#059669" style={{ flexShrink: 0 }} />
          </UrlLinkBox>

          <FeatureList>
            <FeatureItem>
              <CheckCircle2
                size={16}
                color="#10b981"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <span>
                <strong>4×6 Thermal Presets:</strong> Flipkart, Meesho, Amazon, Myntra & Snapdeal
              </span>
            </FeatureItem>
            <FeatureItem>
              <CheckCircle2
                size={16}
                color="#10b981"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <span>
                <strong>Meesho Invoice Separator:</strong> Split tax invoices from shipping labels
              </span>
            </FeatureItem>
            <FeatureItem>
              <CheckCircle2
                size={16}
                color="#4f46e5"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <span>
                <strong>100% Client-Side:</strong> Fast, free & your PDFs never leave your browser
              </span>
            </FeatureItem>
          </FeatureList>

          <ActionsRow>
            <PrimaryAction
              href={target.url}
              target="_blank"
              rel="noopener"
              onClick={handleClose}
            >
              {target.ctaText}
              <ArrowUpRight size={17} />
            </PrimaryAction>
            <SecondaryAction type="button" onClick={handleClose}>
              Stay Here
            </SecondaryAction>
          </ActionsRow>
        </ModalBody>
      </ModalCard>
    </Backdrop>
  );
}

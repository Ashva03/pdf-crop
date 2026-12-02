"use client";

import React from "react";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import {
  ASHVA_CROP_FEATURED_TOOLS,
  getAshvaCropTarget,
} from "@/lib/promoTarget";

const PromoSection = styled.section`
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #312e81 100%);
  color: white;
  padding: 2.75rem 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

const PromoInner = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(165, 180, 252, 0.25);
  border-radius: 18px;
  padding: 2rem;
  backdrop-filter: blur(8px);

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
`;

const TextCol = styled.div`
  max-width: 720px;
`;

const EyebrowBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #6ee7b7;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
`;

const Heading = styled.h2`
  font-size: 1.55rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.45rem;
  line-height: 1.25;

  @media (max-width: 640px) {
    font-size: 1.3rem;
  }
`;

const Subtext = styled.p`
  font-size: 0.96rem;
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0;
`;

const PathPill = styled.span`
  display: inline-block;
  margin-top: 0.65rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.82rem;
  color: #a5b4fc;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(165, 180, 252, 0.25);
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
`;

const PrimaryCta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.975rem;
  padding: 0.9rem 1.5rem;
  border-radius: 12px;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(16, 185, 129, 0.45);
  }
`;

const QuickLinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  align-items: center;
`;

const QuickLinksLabel = styled.span`
  font-size: 0.82rem;
  font-weight: 600;
  color: #94a3b8;
  margin-right: 0.25rem;
`;

const ToolChipLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #e2e8f0;
  font-size: 0.82rem;
  font-weight: 500;
  padding: 0.4rem 0.8rem;
  border-radius: 9999px;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.18);
    border-color: rgba(110, 231, 183, 0.5);
    color: #ffffff;
  }
`;

export default function AshvaCropPromoCard() {
  const pathname = usePathname();
  const target = getAshvaCropTarget(pathname);

  return (
    <PromoSection aria-label="Ashva Crop Recommended Tool">
      <PromoInner>
        <TopRow>
          <TextCol>
            <EyebrowBadge>
              <Sparkles size={14} />
              Recommended Sister Site · crop.ashvainfo.co.in
            </EyebrowBadge>
            <Heading>
              Try {target.label} on Ashva Crop
            </Heading>
            <Subtext>
              {target.bannerText}. Built by Ashva Infotech for Indian online sellers — 100% browser-based A4-to-4×6 thermal cropping, Meesho invoice-label separation, and zero file uploads.
            </Subtext>
            <PathPill>{target.url}</PathPill>
          </TextCol>

          <PrimaryCta
            href={target.url}
            target="_blank"
            rel="noopener"
          >
            {target.ctaText} on Ashva Crop
            <ArrowUpRight size={18} />
          </PrimaryCta>
        </TopRow>

        <QuickLinksRow>
          <QuickLinksLabel>Direct Tools on crop.ashvainfo.co.in:</QuickLinksLabel>
          {ASHVA_CROP_FEATURED_TOOLS.map((tool) => (
            <ToolChipLink
              key={tool.url}
              href={tool.url}
              target="_blank"
              rel="noopener"
            >
              <CheckCircle2 size={13} color="#34d399" />
              {tool.name}
              <ArrowUpRight size={12} />
            </ToolChipLink>
          ))}
        </QuickLinksRow>
      </PromoInner>
    </PromoSection>
  );
}

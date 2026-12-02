"use client";

import Link from "next/link";
import styled from "styled-components";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { getAshvaCropTarget } from "@/lib/promoTarget";

const StickyHeader = styled.header`
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
`;

const TopAnnouncementBar = styled.div`
  background: linear-gradient(90deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%);
  color: #f8fafc;
  border-bottom: 1px solid rgba(165, 180, 252, 0.25);
  padding: 0.45rem 1rem;
  font-size: 0.84rem;
`;

const TopBarInner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  position: relative;
  padding-right: 1.75rem;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    justify-content: flex-start;
    font-size: 0.78rem;
    gap: 0.45rem;
  }
`;

const NewBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: #10b981;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.16rem 0.55rem;
  border-radius: 9999px;
  flex-shrink: 0;
`;

const TopBarMessage = styled.span`
  color: #e2e8f0;
  line-height: 1.35;

  strong {
    color: #ffffff;
  }
`;

const TopBarCta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: #ffffff;
  color: #312e81;
  font-weight: 700;
  font-size: 0.78rem;
  padding: 0.22rem 0.7rem;
  border-radius: 9999px;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    background: #d1fae5;
    color: #065f46;
    transform: translateY(-1px);
  }
`;

const DismissButton = styled.button`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 0.2rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  &:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Nav = styled.nav`
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  position: relative;
`;

const NavContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.75rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width: 991px) {
    padding: 0.9rem 1.5rem;
  }
`;

const Logo = styled.div`
  font-size: 1.35rem;
  font-weight: 700;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;

  img {
    width: 26px;
    height: 26px;
    border-radius: 5px;
    object-fit: contain;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1.15rem;
  align-items: center;
  position: relative;

  @media (max-width: 991px) {
    display: none;
  }
`;

const DropdownMenu = styled.div`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  background: linear-gradient(135deg, #5a52e8 0%, #8546ee 100%);
  border-radius: 0 0 8px 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 0.5rem 0;
  z-index: 1001;
  min-width: 150px;
`;

const DropdownItem = styled(Link)`
  display: block;
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  font-weight: 500;
  transition: background-color 0.2s ease;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const NavLinkContainer = styled.div`
  position: relative;

  &:hover ${DropdownMenu} {
    display: block;
  }
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  opacity: ${(props) => (props.$active ? 1 : 0.85)};
  position: relative;
  padding: 0.65rem 0.85rem;
  cursor: pointer;
  border-radius: 8px;
  margin: 0 0.15rem;

  &:after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 80%;
    height: 3px;
    background: white;
    border-radius: 2px;
    transform: translateX(-50%) scaleX(${(props) => (props.$active ? 1 : 0)});
    transition: transform 0.3s ease;
  }

  &:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.1);
    ${(props) =>
      !props.$active &&
      `
      &:after {
        transform: translateX(-50%) scaleX(1);
      }
    `}
  }

  @media (max-width: 991px) {
    padding: 0.85rem 1rem;
    margin: 0;
    border-radius: 0;

    &:hover {
      background: rgba(255, 255, 255, 0.05);
      &:after {
        transform: translateX(-50%) scaleX(0);
      }
    }

    ${(props) =>
      props.$active &&
      `
      &:hover {
        opacity: 1;
        &:after {
          transform: translateX(-50%) scaleX(1);
        }
      }
    `}
  }
`;

const NavDropdownTrigger = styled.span<{ $active?: boolean }>`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  opacity: ${(props) => (props.$active ? 1 : 0.85)};
  position: relative;
  padding: 0.65rem 0.85rem;
  cursor: default;
  border-radius: 8px;
  margin: 0 0.15rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;

  &:after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 80%;
    height: 3px;
    background: white;
    border-radius: 2px;
    transform: translateX(-50%) scaleX(${(props) => (props.$active ? 1 : 0)});
    transition: transform 0.3s ease;
  }

  &:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.1);
    ${(props) =>
      !props.$active &&
      `
      &:after {
        transform: translateX(-50%) scaleX(1);
      }
    `}
  }
`;

const NavbarPromoButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.875rem;
  padding: 0.55rem 1rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.35);
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(135deg, #059669 0%, #047857 100%);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.45);
  }
`;

const MobileDropdownButton = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  padding: 0.5rem 0;
  text-align: left;
  width: 100%;
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  opacity: ${(props) => (props.$active ? 1 : 0.85)};
  font-size: inherit;
  cursor: pointer;

  &:hover {
    opacity: 1;
  }
`;

const Hamburger = styled.div<{ $isOpen: boolean }>`
  display: none;
  flex-direction: column;
  cursor: pointer;

  @media (max-width: 991px) {
    display: flex;
  }
`;

const MobileNav = styled.div<{ $isOpen: boolean }>`
  display: none;
  flex-direction: column;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  padding: 1rem;
  gap: 0.65rem;
  z-index: 999;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);

  @media (max-width: 991px) {
    display: ${(props) => (props.$isOpen ? "flex" : "none")};
  }
`;

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileConvertOpen, setIsMobileConvertOpen] = useState(false);
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);

  const promoTarget = getAshvaCropTarget(pathname);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("ashva_promo_banner_dismissed") === "1") {
        setIsBannerDismissed(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleDismissBanner = () => {
    setIsBannerDismissed(true);
    try {
      sessionStorage.setItem("ashva_promo_banner_dismissed", "1");
    } catch {
      // Ignore storage access errors
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setIsMobileConvertOpen(false);
  };

  const handleMobileConvertToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileConvertOpen(!isMobileConvertOpen);
  };

  const isConvertActive = [
    "/images-to-pdf",
    "/docs-to-pdf",
    "/pdf-to-word",
    "/pdf-to-jpg",
    "/merge-pdf",
    "/compress-pdf",
    "/edit-pdf",
  ].includes(pathname);

  const isLabelActive = [
    "/flipkart-label",
    "/amazon-label",
    "/meesho-label",
    "/snapdeal-label",
    "/myntra-label",
  ].includes(pathname);

  const isInfoActive = [
    "/case-studies",
    "/tutorials",
    "/about",
    "/faq",
  ].includes(pathname);

  return (
    <StickyHeader>
      {!isBannerDismissed && (
        <TopAnnouncementBar role="region" aria-label="Ashva Crop Announcement">
          <TopBarInner>
            <NewBadge>
              <Sparkles size={11} />
              Upgraded
            </NewBadge>
            <TopBarMessage>
              {promoTarget.bannerText}{" "}
              <strong>{promoTarget.displayPath}</strong>
            </TopBarMessage>
            <TopBarCta
              href={promoTarget.url}
              target="_blank"
              rel="noopener"
              title={`Open ${promoTarget.label} on crop.ashvainfo.co.in`}
            >
              {promoTarget.ctaText}
              <ArrowUpRight size={13} />
            </TopBarCta>
            <DismissButton
              type="button"
              aria-label="Dismiss announcement banner"
              onClick={handleDismissBanner}
            >
              <X size={15} />
            </DismissButton>
          </TopBarInner>
        </TopAnnouncementBar>
      )}

      <Nav>
        <NavContent>
          <Link href="/" style={{ textDecoration: "none" }}>
            <Logo>
              <img src="/favicon-32x32.png" alt="PDF Cropper Logo" />
              PDF Cropper
            </Logo>
          </Link>
          <Hamburger $isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X className="h-6 w-6" style={{ color: "white" }} />
            ) : (
              <Menu className="h-6 w-6" style={{ color: "white" }} />
            )}
          </Hamburger>
          <NavLinks>
            <NavLink
              href="/"
              $active={pathname === "/"}
              onClick={handleLinkClick}
            >
              Home
            </NavLink>
            <NavLinkContainer>
              <NavDropdownTrigger $active={isLabelActive}>
                Labels
              </NavDropdownTrigger>
              <DropdownMenu>
                <DropdownItem href="/flipkart-label" onClick={handleLinkClick}>
                  Flipkart Label
                </DropdownItem>
                <DropdownItem href="/amazon-label" onClick={handleLinkClick}>
                  Amazon Label
                </DropdownItem>
                <DropdownItem href="/meesho-label" onClick={handleLinkClick}>
                  Meesho Label
                </DropdownItem>
                <DropdownItem href="/snapdeal-label" onClick={handleLinkClick}>
                  Snapdeal Label
                </DropdownItem>
                <DropdownItem href="/myntra-label" onClick={handleLinkClick}>
                  Myntra Label
                </DropdownItem>
              </DropdownMenu>
            </NavLinkContainer>
            <NavLinkContainer>
              <NavDropdownTrigger $active={isConvertActive}>
                PDF Tools
              </NavDropdownTrigger>
              <DropdownMenu>
                <DropdownItem href="/images-to-pdf" onClick={handleLinkClick}>
                  Images to PDF
                </DropdownItem>
                <DropdownItem href="/pdf-to-jpg" onClick={handleLinkClick}>
                  PDF to JPG
                </DropdownItem>
                <DropdownItem href="/merge-pdf" onClick={handleLinkClick}>
                  Merge PDF
                </DropdownItem>
                <DropdownItem href="/compress-pdf" onClick={handleLinkClick}>
                  Compress PDF
                </DropdownItem>
                <DropdownItem href="/edit-pdf" onClick={handleLinkClick}>
                  Edit PDF
                </DropdownItem>
              </DropdownMenu>
            </NavLinkContainer>
            <NavLink
              href="/blog"
              $active={pathname === "/blog"}
              onClick={handleLinkClick}
            >
              Blog
            </NavLink>
            <NavLinkContainer>
              <NavDropdownTrigger $active={isInfoActive}>
                Resources
              </NavDropdownTrigger>
              <DropdownMenu>
                <DropdownItem href="/tutorials" onClick={handleLinkClick}>
                  Tutorials & Guides
                </DropdownItem>
                <DropdownItem href="/about" onClick={handleLinkClick}>
                  About Us
                </DropdownItem>
                <DropdownItem href="/faq" onClick={handleLinkClick}>
                  FAQ
                </DropdownItem>
              </DropdownMenu>
            </NavLinkContainer>
            <NavLink
              href="/contact"
              $active={pathname === "/contact"}
              onClick={handleLinkClick}
            >
              Contact
            </NavLink>
            <NavbarPromoButton
              href={promoTarget.url}
              target="_blank"
              rel="noopener"
              title={`Open ${promoTarget.url}`}
            >
              <Sparkles size={14} />
              Ashva Crop
              <ArrowUpRight size={14} />
            </NavbarPromoButton>
          </NavLinks>
        </NavContent>

        <MobileNav $isOpen={isOpen}>
          <NavbarPromoButton
            href={promoTarget.url}
            target="_blank"
            rel="noopener"
            onClick={handleLinkClick}
            style={{ justifyContent: "center", marginBottom: "0.25rem" }}
          >
            <Sparkles size={14} />
            {promoTarget.ctaText} ({promoTarget.displayPath})
            <ArrowUpRight size={14} />
          </NavbarPromoButton>
          <NavLink href="/" $active={pathname === "/"} onClick={handleLinkClick}>
            Home
          </NavLink>
          <NavLink
            href="/flipkart-label"
            $active={pathname === "/flipkart-label"}
            onClick={handleLinkClick}
          >
            Flipkart Label
          </NavLink>
          <NavLink
            href="/meesho-label"
            $active={pathname === "/meesho-label"}
            onClick={handleLinkClick}
          >
            Meesho Label
          </NavLink>
          <NavLink
            href="/snapdeal-label"
            $active={pathname === "/snapdeal-label"}
            onClick={handleLinkClick}
          >
            Snapdeal Label
          </NavLink>
          <NavLink
            href="/amazon-label"
            $active={pathname === "/amazon-label"}
            onClick={handleLinkClick}
          >
            Amazon Label
          </NavLink>
          <NavLink
            href="/myntra-label"
            $active={pathname === "/myntra-label"}
            onClick={handleLinkClick}
          >
            Myntra Label
          </NavLink>
          <MobileDropdownButton
            onClick={handleMobileConvertToggle}
            $active={isConvertActive}
          >
            PDF Convert {isMobileConvertOpen ? "▲" : "▼"}
          </MobileDropdownButton>
          {isMobileConvertOpen && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                paddingLeft: "1.5rem",
                gap: "0.5rem",
              }}
            >
              <NavLink
                href="/images-to-pdf"
                $active={pathname === "/images-to-pdf"}
                onClick={handleLinkClick}
              >
                Images to PDF
              </NavLink>
              <NavLink
                href="/pdf-to-jpg"
                $active={pathname === "/pdf-to-jpg"}
                onClick={handleLinkClick}
              >
                PDF to JPG
              </NavLink>
              <NavLink
                href="/merge-pdf"
                $active={pathname === "/merge-pdf"}
                onClick={handleLinkClick}
              >
                Merge PDF
              </NavLink>
              <NavLink
                href="/compress-pdf"
                $active={pathname === "/compress-pdf"}
                onClick={handleLinkClick}
              >
                Compress PDF
              </NavLink>
              <NavLink
                href="/edit-pdf"
                $active={pathname === "/edit-pdf"}
                onClick={handleLinkClick}
              >
                Edit PDF
              </NavLink>
            </div>
          )}
          <NavLink
            href="/tutorials"
            $active={pathname === "/tutorials"}
            onClick={handleLinkClick}
          >
            Tutorials
          </NavLink>
          <NavLink
            href="/blog"
            $active={pathname === "/blog"}
            onClick={handleLinkClick}
          >
            Blog
          </NavLink>
          <NavLink
            href="/about"
            $active={pathname === "/about"}
            onClick={handleLinkClick}
          >
            About
          </NavLink>
          <NavLink
            href="/faq"
            $active={pathname === "/faq"}
            onClick={handleLinkClick}
          >
            FAQ
          </NavLink>
          <NavLink
            href="/contact"
            $active={pathname === "/contact"}
            onClick={handleLinkClick}
          >
            Contact
          </NavLink>
        </MobileNav>
      </Nav>
    </StickyHeader>
  );
}

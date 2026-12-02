"use client";

import styled from "styled-components";
import FooterComponent from "./Footer";
import AshvaCropPromoCard from "./AshvaCropPromoCard";
import AshvaCropPromoModal from "./AshvaCropPromoModal";

const Main = styled.main`
  min-height: calc(100vh - 200px);
`;

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AshvaCropPromoModal />
      <Main>{children}</Main>
      <AshvaCropPromoCard />
      <FooterComponent />
    </>
  );
}

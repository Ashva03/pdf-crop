"use client";

import styled from "styled-components";
import FooterComponent from "./Footer";
import AshvaCropPromoCard from "./AshvaCropPromoCard";
import AshvaCropPromoModal from "./AshvaCropPromoModal";
import AshvaCropUploadDialog from "./AshvaCropUploadDialog";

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
      <AshvaCropUploadDialog />
      <Main>{children}</Main>
      <AshvaCropPromoCard />
      <FooterComponent />
    </>
  );
}

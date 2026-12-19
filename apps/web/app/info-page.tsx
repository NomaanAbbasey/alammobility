import type { ReactNode } from "react";
import { ActionLink, ContentPage } from "@alammobility/ui/components";
import { MarketingFooter } from "./marketing-footer";
import { MarketingHeader } from "./marketing-header";

export function InfoPage({ title, intro, children, wide }: { title: string; intro: string; children: ReactNode; wide?: boolean }) {
  return <>
    <MarketingHeader />
    <ContentPage title={title} intro={intro} wide={wide}>
      {children}
      <ActionLink href="/book">Book a ride</ActionLink>
    </ContentPage>
    <MarketingFooter />
  </>;
}

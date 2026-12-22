import "@/app/landing.css";
import Nav from "@/components/landing/Nav";
import Closing from "@/components/landing/Closing";
import CookieBanner from "@/components/CookieBanner";
import { MotionProvider } from "@/components/landing/motion";
import { siteBody } from "./fonts";

/** Shared frame for every marketing page: new nav, footer, palette and motion settings. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <main id="main-content" className={`lx min-h-screen ${siteBody.variable}`}>
      <MotionProvider>
        <Nav />
        {children}
        <Closing />
      </MotionProvider>
      <CookieBanner />
    </main>
  );
}

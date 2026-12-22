import "@/app/landing.css";
import Nav from "@/components/landing/Nav";
import Closing from "@/components/landing/Closing";
import CookieBanner from "@/components/CookieBanner";
import { MotionProvider } from "@/components/landing/motion";
import { siteBody } from "./fonts";

/** Shared frame for every marketing page: new nav, footer, palette and motion settings. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`lx min-h-screen ${siteBody.variable}`}>
      <MotionProvider>
        <Nav />
        <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
        <Closing />
      </MotionProvider>
      <CookieBanner />
    </div>
  );
}

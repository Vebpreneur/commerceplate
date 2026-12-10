import { buildMerchantPolicies } from "@/lib/merchantPolicies";
import Cart from "@/components/cart/Cart";
import OpenCart from "@/components/cart/OpenCart";
import config from "@/config/config.json";
import theme from "@/config/theme.json";
import Announcement from "@/helpers/Announcement";
import TwSizeIndicator from "@/helpers/TwSizeIndicator";
import Footer from "@/partials/Footer";
import Header from "@/partials/Header";
import Providers from "@/partials/Providers";
import {getStoreNavigation,getMenuFavorites} from "@/lib/shopify/navigation";
import "@/styles/main.css";
import AnalyticsConsent from "../components/AnalyticsConsent";
import PawliraAssistant from "../components/PawliraAssistant";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [categories,favorites] = await Promise.all([getStoreNavigation(),getMenuFavorites()]);
  // import google font css
  const { store } = buildMerchantPolicies(config.site.base_url);
  const pf = theme.fonts.font_family.primary;
  const sf = theme.fonts.font_family.secondary;

  return (
    <html suppressHydrationWarning={true} lang="sv">

      <head>
        <meta name="p:domain_verify" content="9fedf7fbcdae81346c516b35df007076" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(store).replace(/</g, "\\u003c") }} />
        {/* responsive meta */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />

        {/* favicon */}
        {config.site.favicon && <link rel="shortcut icon" href={config.site.favicon} />}
        {/* theme meta */}
        <meta name="theme-name" content="pawlira" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#faf8f3"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#121110"
        />

        {/* google font css */}
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href={`https://fonts.googleapis.com/css2?family=${pf}${
            sf && sf !== pf ? "&family=" + sf : ""
          }&display=swap`}
          rel="stylesheet"
        />
      </head>

      <body
        suppressHydrationWarning={true}
        className="min-h-screen flex flex-col"
      >
        <Providers>
          <a href="#main" className="pawlira-skip-link">Hoppa till innehåll</a>
          <Announcement />
          <Header categories={categories} favorites={favorites}>
            <OpenCart />
            <Cart />
          </Header>
          <main id="main" className="grow">{children}</main>
          <Footer categories={categories} />
        </Providers>
        <AnalyticsConsent />
        {(process.env.PAWLIRA_ASSISTANT_ENABLED === "true" || process.env.VERCEL_ENV === "preview") && <PawliraAssistant />}
        <TwSizeIndicator />
      </body>
    </html>
  );
}

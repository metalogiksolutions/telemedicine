import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Doccure",
  description:
    "The responsive professional Doccure template offers many features, like scheduling appointments with top doctors, clinics, and hospitals via voice, video call & chat.",
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="shortcut icon" href="/assets/img/favicon.png" type="image/x-icon" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png" />

        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/plugins/fontawesome/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/assets/plugins/fontawesome/css/all.min.css" />
        <link rel="stylesheet" href="/assets/css/iconsax.css" />
        <link rel="stylesheet" href="/assets/css/feather.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />

        {/* Extra stylesheets used by most public-site pages */}
        <link rel="stylesheet" href="/assets/css/animate.css" />
        <link rel="stylesheet" href="/assets/plugins/slick/slick.css" />
        <link rel="stylesheet" href="/assets/plugins/slick/slick-theme.css" />
        <link rel="stylesheet" href="/assets/plugins/wow/css/animate.css" />
        <link rel="stylesheet" href="/assets/plugins/select2/css/select2.min.css" />
        <link rel="stylesheet" href="/assets/plugins/fancybox/jquery.fancybox.min.css" />
      </head>
      <body>
        {/* Theme toggle + core libraries needed by every plugin/script below */}
        <Script src="/assets/js/theme-script.js" strategy="beforeInteractive" />
        <Script src="/assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="beforeInteractive" />

        <div className="main-wrapper">
          <Header />

          {children}

          <Footer />

          {/* Cursor */}
          <div className="mouse-cursor cursor-outer"></div>
          <div className="mouse-cursor cursor-inner"></div>
        </div>

        {/* ScrollToTop */}
        <div className="progress-wrap active-progress">
          <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
            <path
              d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
              style={{
                transition: "stroke-dashoffset 10ms linear 0s",
                strokeDasharray: "307.919px, 307.919px",
                strokeDashoffset: "228.265px",
              }}
            ></path>
          </svg>
        </div>

        {/* Plugins used by script.js (which loads last) */}
        <Script src="/assets/js/feather.min.js" strategy="afterInteractive" async={false} />
        <Script src="/assets/js/backToTop.js" strategy="afterInteractive" async={false} />
        <Script src="/assets/plugins/select2/js/select2.min.js" strategy="afterInteractive" async={false} />
        <Script src="/assets/plugins/slick/slick.min.js" strategy="afterInteractive" async={false} />
        <Script src="/assets/plugins/fancybox/jquery.fancybox.min.js" strategy="afterInteractive" async={false} />
        <Script src="/assets/js/counter.js" strategy="afterInteractive" async={false} />
        <Script src="/assets/plugins/wow/js/wow.min.js" strategy="afterInteractive" async={false} />

        {/* Runs last so the plugins it calls (counter, slick, theiaStickySidebar, etc.) are registered first */}
        <Script src="/assets/js/script.js" strategy="afterInteractive" async={false} />
      </body>
    </html>
  );
}

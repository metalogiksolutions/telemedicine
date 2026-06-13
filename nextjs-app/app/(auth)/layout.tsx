import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Doccure",
  description:
    "The responsive professional Doccure template offers many features, like scheduling appointments with top doctors, clinics, and hospitals via voice, video call & chat.",
};

export default function AuthLayout({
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
      </head>
      <body>
        {/* Theme toggle + core libraries needed by every plugin/script below */}
        <Script src="/assets/js/theme-script.js" strategy="beforeInteractive" />
        <Script src="/assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="beforeInteractive" />

        <div className="main-wrapper">
          {children}

          {/* Cursor */}
          <div className="mouse-cursor cursor-outer"></div>
          <div className="mouse-cursor cursor-inner"></div>
        </div>

        {/* Runs last so the plugins it calls are registered first */}
        <Script src="/assets/js/script.js" strategy="afterInteractive" async={false} />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata: Metadata = {
  title: "Doccure - Dashboard",
  description:
    "The responsive professional Doccure template offers many features, like scheduling appointments with top doctors, clinics, and hospitals via voice, video call & chat.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" type="image/x-icon" href="/admin-assets/img/favicon.png" />

        <link rel="stylesheet" href="/admin-assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/admin-assets/plugins/fontawesome/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/admin-assets/plugins/fontawesome/css/all.min.css" />
        <link rel="stylesheet" href="/admin-assets/css/feathericon.min.css" />
        <link rel="stylesheet" href="/admin-assets/css/custom.css" />
      </head>
      <body>
        <div className="main-wrapper">
          <AdminHeader />
          <AdminSidebar />

          <div className="page-wrapper">{children}</div>
        </div>

        <Script src="/admin-assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/admin-assets/js/bootstrap.bundle.min.js" strategy="beforeInteractive" />

        <Script src="/admin-assets/plugins/slimscroll/jquery.slimscroll.min.js" strategy="afterInteractive" async={false} />

        {/* Runs last so it can wire up the sidebar, dropdowns, etc. registered above */}
        <Script src="/admin-assets/js/script.js" strategy="afterInteractive" async={false} />
      </body>
    </html>
  );
}

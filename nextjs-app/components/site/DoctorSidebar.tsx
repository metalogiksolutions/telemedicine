"use client";

import { usePathname } from "next/navigation";

const NAV_ITEMS: {
  href: string;
  icon: string;
  label: string;
  badge?: string;
}[] = [
  { href: "/doctor-dashboard", icon: "isax isax-category-2", label: "Dashboard" },
  { href: "/doctor-request", icon: "isax isax-clipboard-tick", label: "Requests", badge: "2" },
  { href: "/appointments", icon: "isax isax-calendar-1", label: "Appointments" },
  { href: "/available-timings", icon: "isax isax-calendar-tick", label: "Available Timings" },
  { href: "/my-patients", icon: "fa-solid fa-user-injured", label: "My Patients" },
  { href: "/doctor-specialities", icon: "isax isax-clock", label: "Specialties & Services" },
  { href: "/reviews", icon: "isax isax-star-1", label: "Reviews" },
  { href: "/accounts", icon: "isax isax-profile-tick", label: "Accounts" },
  { href: "/invoices", icon: "isax isax-document-text", label: "Invoices" },
  { href: "/doctor-payment", icon: "fa-solid fa-money-bill-1", label: "Payout Settings" },
  { href: "/chat-doctor", icon: "isax isax-messages-1", label: "Message", badge: "7" },
  { href: "/doctor-blog", icon: "isax isax-grid-5", label: "Blog" },
  { href: "/doctor-profile-settings", icon: "isax isax-setting-2", label: "Profile Settings" },
  { href: "/social-media", icon: "fa-solid fa-shield-halved", label: "Social Media" },
  { href: "/doctor-change-password", icon: "isax isax-key", label: "Change Password" },
  { href: "/login", icon: "isax isax-logout", label: "Logout" },
];

export default function DoctorSidebar() {
  const pathname = usePathname();

  return (
    <div className="profile-sidebar doctor-sidebar profile-sidebar-new">
      <div className="widget-profile pro-widget-content">
        <div className="profile-info-widget">
          <a href="/doctor-profile" className="booking-doc-img">
            <img src="/assets/img/doctors-dashboard/doctor-profile-img.jpg" alt="User Image" />
          </a>
          <div className="profile-det-info">
            <h3><a href="/doctor-profile">Dr Edalin Hendry</a></h3>
            <div className="patient-details">
              <h5 className="mb-0">BDS, MDS - Oral &amp; Maxillofacial Surgery</h5>
            </div>
            <span className="badge doctor-role-badge"><i className="fa-solid fa-circle"></i>Dentist</span>
          </div>
        </div>
      </div>
      <div className="doctor-available-head">
        <div className="input-block input-block-new">
          <label className="form-label">Availability <span className="text-danger">*</span></label>
          <select className="select form-control">
            <option>I am Available Now</option>
            <option>Not Available</option>
          </select>
        </div>
      </div>
      <div className="dashboard-widget">
        <nav className="dashboard-menu">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className={pathname === item.href ? "active" : undefined}>
                <a href={item.href}>
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                  {item.badge && <small className="unread-msg">{item.badge}</small>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

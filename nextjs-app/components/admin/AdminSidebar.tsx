"use client";

import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => (pathname === href ? "active" : undefined);

  return (
    <div className="sidebar" id="sidebar">
      <div className="sidebar-inner slimscroll">
        <div id="sidebar-menu" className="sidebar-menu">
          <ul>
            <li className="menu-title">
              <span>Main</span>
            </li>
            <li className={isActive("/admin")}>
              <a href="/admin">
                <i className="fe fe-home"></i> <span>Dashboard</span>
              </a>
            </li>
            <li className={isActive("/admin/appointment-list")}>
              <a href="/admin/appointment-list">
                <i className="fe fe-layout"></i> <span>Appointments</span>
              </a>
            </li>
            <li className={isActive("/admin/specialities")}>
              <a href="/admin/specialities">
                <i className="fe fe-users"></i> <span>Specialities</span>
              </a>
            </li>
            <li className={isActive("/admin/doctor-list")}>
              <a href="/admin/doctor-list">
                <i className="fe fe-user-plus"></i> <span>Doctors</span>
              </a>
            </li>
            <li className={isActive("/admin/patient-list")}>
              <a href="/admin/patient-list">
                <i className="fe fe-user"></i> <span>Patients</span>
              </a>
            </li>
            <li className={isActive("/admin/reviews")}>
              <a href="/admin/reviews">
                <i className="fe fe-star-o"></i> <span>Reviews</span>
              </a>
            </li>
            <li className={isActive("/admin/transactions-list")}>
              <a href="/admin/transactions-list">
                <i className="fe fe-activity"></i> <span>Transactions</span>
              </a>
            </li>
            <li className={isActive("/admin/settings")}>
              <a href="/admin/settings">
                <i className="fe fe-vector"></i> <span>Settings</span>
              </a>
            </li>
            <li className="submenu">
              <a href="#">
                <i className="fe fe-document"></i> <span> Reports</span> <span className="menu-arrow"></span>
              </a>
              <ul style={{ display: "none" }}>
                <li>
                  <a className={isActive("/admin/invoice-report")} href="/admin/invoice-report">
                    Invoice Reports
                  </a>
                </li>
              </ul>
            </li>
            <li className="menu-title">
              <span>Pages</span>
            </li>
            <li className={isActive("/admin/profile")}>
              <a href="/admin/profile">
                <i className="fe fe-user-plus"></i> <span>Profile</span>
              </a>
            </li>
            <li className="submenu">
              <a href="#">
                <i className="fe fe-document"></i> <span> Authentication </span> <span className="menu-arrow"></span>
              </a>
              <ul style={{ display: "none" }}>
                <li>
                  <a href="/admin/login"> Login </a>
                </li>
                <li>
                  <a href="/admin/register"> Register </a>
                </li>
                <li>
                  <a href="/admin/forgot-password"> Forgot Password </a>
                </li>
                <li>
                  <a href="/admin/lock-screen"> Lock Screen </a>
                </li>
              </ul>
            </li>
            <li className="submenu">
              <a href="#">
                <i className="fe fe-warning"></i> <span> Error Pages </span> <span className="menu-arrow"></span>
              </a>
              <ul style={{ display: "none" }}>
                <li>
                  <a href="/admin/error-404">404 Error </a>
                </li>
                <li>
                  <a href="/admin/error-500">500 Error </a>
                </li>
              </ul>
            </li>
            <li className={isActive("/admin/blank-page")}>
              <a href="/admin/blank-page">
                <i className="fe fe-file"></i> <span>Blank Page</span>
              </a>
            </li>
            <li className="menu-title">
              <span>UI Interface</span>
            </li>
            <li className={isActive("/admin/components")}>
              <a href="/admin/components">
                <i className="fe fe-vector"></i> <span>Components</span>
              </a>
            </li>
            <li className="submenu">
              <a href="#">
                <i className="fe fe-layout"></i> <span> Forms </span> <span className="menu-arrow"></span>
              </a>
              <ul style={{ display: "none" }}>
                <li>
                  <a href="/admin/form-basic-inputs">Basic Inputs </a>
                </li>
                <li>
                  <a href="/admin/form-input-groups">Input Groups </a>
                </li>
                <li>
                  <a href="/admin/form-horizontal">Horizontal Form </a>
                </li>
                <li>
                  <a href="/admin/form-vertical"> Vertical Form </a>
                </li>
                <li>
                  <a href="/admin/form-mask"> Form Mask </a>
                </li>
                <li>
                  <a href="/admin/form-validation"> Form Validation </a>
                </li>
              </ul>
            </li>
            <li className="submenu">
              <a href="#">
                <i className="fe fe-table"></i> <span> Tables </span> <span className="menu-arrow"></span>
              </a>
              <ul style={{ display: "none" }}>
                <li>
                  <a href="/admin/tables-basic">Basic Tables </a>
                </li>
                <li>
                  <a href="/admin/data-tables">Data Table </a>
                </li>
              </ul>
            </li>
            <li className="submenu">
              <a href="javascript:void(0);">
                <i className="fe fe-code"></i> <span>Multi Level</span> <span className="menu-arrow"></span>
              </a>
              <ul style={{ display: "none" }}>
                <li className="submenu">
                  <a href="javascript:void(0);">
                    {" "}
                    <span>Level 1</span> <span className="menu-arrow"></span>
                  </a>
                  <ul style={{ display: "none" }}>
                    <li>
                      <a href="javascript:void(0);">
                        <span>Level 2</span>
                      </a>
                    </li>
                    <li className="submenu">
                      <a href="javascript:void(0);">
                        {" "}
                        <span> Level 2</span> <span className="menu-arrow"></span>
                      </a>
                      <ul style={{ display: "none" }}>
                        <li>
                          <a href="javascript:void(0);">Level 3</a>
                        </li>
                        <li>
                          <a href="javascript:void(0);">Level 3</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="javascript:void(0);">
                        {" "}
                        <span>Level 2</span>
                      </a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="javascript:void(0);">
                    {" "}
                    <span>Level 1</span>
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

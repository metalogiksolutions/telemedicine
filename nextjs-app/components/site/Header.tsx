export default function Header() {
  return (
    <>
			<div className="header-theme header-theme-two">
				<button type="button" id="dark-mode-toggle" className="theme-toggle moon">
					<i className="isax isax-moon5"></i>
				</button>
				<button type="button" id="light-mode-toggle" className="theme-toggle sun">
					<i className="isax isax-sun-15"></i>
				</button>
			</div>

			<div className="header-topbar">
				<div className="container">
					<div className="topbar-info">
						<div className="header-info">
							<p><i className="isax isax-message-text5 me-1"></i>info@example.com</p>
							<p><i className="isax isax-call5 me-1"></i>+1 66589 14556</p>
						</div>
						<ul>
							<li className="drop-header">
								<div className="dropdown dropdown-country">
									<a href="#" data-bs-toggle="dropdown" aria-expanded="false">
										<img src="/assets/img/flags/us-flag.svg" alt="flag" /> ENG
									</a>
									<ul className="dropdown-menu p-2 mt-2">
										<li>
											<a className="dropdown-item rounded d-flex align-items-center" href="#">
												<img src="/assets/img/flags/us-flag.svg" className="me-2" alt="flag" />ENG
											</a>
										</li>
										<li>
											<a className="dropdown-item rounded d-flex align-items-center" href="#">
												<img src="/assets/img/flags/arab-flag.svg" className="me-2" alt="flag" />ARA
											</a>
										</li>
										<li>
											<a className="dropdown-item rounded d-flex align-items-center" href="#">
												<img src="/assets/img/flags/france-flag.svg" className="me-2" alt="flag" />FRA
											</a>
										</li>
									</ul>
								</div>
							</li>
							<li className="social-header">
								<div className="social-icon">
									<a href="#"><i className="fa-brands fa-facebook"></i></a>
									<a href="#"><i className="fa-brands fa-x-twitter"></i></a>
									<a href="#"><i className="fa-brands fa-instagram"></i></a>
									<a href="#"><i className="fa-brands fa-linkedin"></i></a>
								</div>
							</li>
						</ul>
					</div>
				</div>
			</div>
			
			{/* Header */}
			<header className="header header-default">
				<div className="container">
					<nav className="navbar navbar-expand-lg header-nav">
						<div className="navbar-header">
							<a id="mobile_btn" href="#">
								<i className="fa-solid fa-bars"></i>
							</a>
							<a href="/" className="navbar-brand logo">
								<img src="/assets/img/logo.svg" className="img-fluid" alt="Logo" />
							</a>
						</div>
						<div className="header-menu">
							<div className="main-menu-wrapper">
								<div className="menu-header">
									<a href="/" className="menu-logo">
										<img src="/assets/img/logo.svg" className="img-fluid" alt="Logo" />
									</a>
									<a id="menu_close" className="menu-close" href="#">
										<i className="fas fa-times"></i>
									</a>
								</div>
								<ul className="main-nav">
									<li className="has-submenu megamenu active">
										<a href="#" className="main-menu">Home <span><i className="fa-solid fa-chevron-down"></i></span></a>
										<ul className="submenu mega-submenu">
											<li>
												<div className="megamenu-wrapper">
													<div className="row">
														<div className="col">
															<div className="single-demo active">
																<div className="demo-img">
																	<a href="/" className="inner-demo-img"><img src="/assets/img/home/home.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/" className="inner-demo-img">General Home 1</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo ">
																<div className="demo-img">
																	<a href="/index-2" className="inner-demo-img"><img src="/assets/img/home/home-01.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-2" className="inner-demo-img">General Home 2</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-3" className="inner-demo-img"><img src="/assets/img/home/home-02.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-3" className="inner-demo-img">Dental</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-4" className="inner-demo-img"><img src="/assets/img/home/home-03.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-4" className="inner-demo-img">Pediatrics</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-5" className="inner-demo-img"><img src="/assets/img/home/home-04.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-5" className="inner-demo-img">ENT</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-6" className="inner-demo-img"><img src="/assets/img/home/home-05.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-6" className="inner-demo-img">Veterinary</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo ">
																<div className="demo-img">
																	<a href="/index-7" className="inner-demo-img"><img src="/assets/img/home/home-06.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-7" className="inner-demo-img">Cardiology</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-8" className="inner-demo-img"><img src="/assets/img/home/home-07.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-8" className="inner-demo-img">Eye Care</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-9" className="inner-demo-img"><img src="/assets/img/home/home-08.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-9" className="inner-demo-img">Home Care</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-10" className="inner-demo-img"><img src="/assets/img/home/home-09.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-10" className="inner-demo-img">Fertility</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-11" className="inner-demo-img"><img src="/assets/img/home/home-10.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-11" className="inner-demo-img">Cosmetic Surgery</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-12" className="inner-demo-img"><img src="/assets/img/home/home-11.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-12" className="inner-demo-img">Laboratory</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="/index-13" className="inner-demo-img"><img src="/assets/img/home/home-12.jpg" className="img-fluid" alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="/index-13" className="inner-demo-img">Pharmacy</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="#" className="inner-demo-img"><img src="/assets/img/home/coming-soon.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="#" className="inner-demo-img">Coming Soon</a>
																</div>
															</div>
														</div>
														<div className="col">
															<div className="single-demo">
																<div className="demo-img">
																	<a href="#" className="inner-demo-img"><img src="/assets/img/home/coming-soon.jpg" className="img-fluid " alt="img" /></a>
																</div>
																<div className="demo-info">
																	<a href="#" className="inner-demo-img">Coming Soon</a>
																</div>
															</div>
														</div>
													</div>
												</div>
											</li>
										</ul>
									</li>
									<li className="has-submenu">
										<a href="#" className="main-menu">Doctors <span><i className="fa-solid fa-chevron-down"></i></span></a>
										<ul className="submenu sub-menu-one">
											<li>
												<div className="row">
													<div className="col-lg-6">
														<ul className="sub-menu-list">
															<li><a href="/doctor-dashboard">Doctor Dashboard</a></li>
															<li><a href="/appointments">Appointments</a></li>
															<li><a href="/available-timings">Available Timing</a></li>
															<li><a href="/my-patients">Patients List</a></li>
															<li><a href="/chat-doctor">Chat</a></li>
															<li><a href="/invoices">Invoices</a></li>
															<li><a href="/doctor-profile-settings">Profile Settings</a></li>
														</ul>
													</div>
													<div className="col-lg-6">
														<div className="menu-img">
															<img src="/assets/img/home/menu-img-1.jpg" alt="listing" className="img-fluid" />
														</div>
													</div>
												</div>
											</li>
										</ul>
									</li>
									<li className="has-submenu">
										<a href="#" className="main-menu">Patients <span><i className="fa-solid fa-chevron-down"></i></span></a>
										<ul className="submenu sub-menu-one sub-menu-two">
											<li>
												<div className="row">
													<div className="col-lg-4 sub-menu-left">
														<ul className="sub-menu-list">
															<li><a href="/patient-dashboard">Patient Dashboard</a></li>
															<li><a href="/map-grid">Doctors Grid</a></li>
															<li><a href="/map-list">Doctors List</a></li>
															<li><a href="/map-list-availability">Doctors Availability</a></li>
															<li><a href="/booking">Booking</a></li>
															<li><a href="/booking-1">Booking 1</a></li>
															<li><a href="/booking-2">Booking 2</a></li>
															<li><a href="/booking-popup">Booking Popup</a></li>
														</ul>
													</div>
													<div className="col-lg-4">
														<ul className="sub-menu-list">
															<li><a href="/search">Search Doctor 1</a></li>
															<li><a href="/search-2">Search Doctor 2</a></li>
															<li><a href="/doctor-profile">Doctor Profile 1</a></li>
															<li><a href="/doctor-profile-2">Doctor Profile 2</a></li>
															<li><a href="/checkout">Checkout</a></li>
															<li><a href="/favourites">Favourites</a></li>
															<li><a href="/chat">Chat</a></li>
															<li><a href="/profile-settings">Profile Settings</a></li>
														</ul>
													</div>
													<div className="col-lg-4">
														<div className="menu-img">
															<img src="/assets/img/home/menu-img-2.jpg" alt="listing" className="img-fluid" />
														</div>
													</div>
												</div>
											</li>
										</ul>
									</li>
									<li className="has-submenu">
										<a href="#" className="main-menu">Pharmacy <span><i className="fa-solid fa-chevron-down"></i></span></a>
										<ul className="submenu sub-menu-one sub-menu-three">
											<li>
												<div className="row">
													<div className="col-lg-6">
														<ul className="sub-menu-list">
															<li><a href="/index-13">Pharmacy</a></li>
															<li><a href="/pharmacy-details">Pharmacy Details</a></li>
															<li><a href="/pharmacy-search">Pharmacy Search</a></li>
															<li><a href="/product-all">Product</a></li>
															<li><a href="/product-description">Product Description</a></li>
															<li><a href="/cart">Cart</a></li>
															<li><a href="/product-checkout">Product Checkout</a></li>
															<li><a href="/payment-success">Payment Success</a></li>
															<li><a href="/pharmacy-register">Pharmacy Register</a></li>
														</ul>
													</div>
													<div className="col-lg-6">
														<div className="menu-img">
															<img src="/assets/img/home/menu-img-3.jpg" alt="listing" className="img-fluid" />
														</div>
													</div>
												</div>
											</li>
										</ul>
									</li>
									<li className="has-submenu megamenu">
										<a href="#" className="main-menu">Pages <span><i className="fa-solid fa-chevron-down"></i></span></a>
										<ul className="submenu mega-submenu">
											<li>
												<div className="megamenu-wrapper megamenu-wrapper-one">
													<div className="row">
														<div className="col-lg-3 sub-menu-left">
															<ul className="sub-menu-list">
																<li><a href="/about-us">About Us</a></li>
																<li><a href="/contact-us">Contact Us</a></li>
																<li><a href="/hospitals">Hospitals</a></li>
																<li><a href="/speciality">Speciality</a></li>
																<li><a href="/clinic">Clinic</a></li>
																<li><a href="/blank-page">Starter Page</a></li>
																<li><a href="/pricing">Pricing Plan</a></li>
																<li><a href="/faq">FAQ</a></li>
															</ul>
														</div>
														<div className="col-lg-3 sub-menu-left">
															<ul className="sub-menu-list">
																<li><a href="/login-email">Login Email</a></li>
																<li><a href="/login-phone">Login Phone</a></li>
																<li><a href="/doctor-signup">Doctor Signup</a></li>
																<li><a href="/patient-signup">Patient Signup</a></li>
																<li><a href="/forgot-password">Forgot Password 1</a></li>
																<li><a href="/forgot-password2">Forgot Password 2</a></li>
																<li><a href="/login-email-otp">Email OTP</a></li>
																<li><a href="/login-phone-otp">Phone OTP</a></li>
															</ul>
														</div>
														<div className="col-lg-3 sub-menu-left">
															<ul className="sub-menu-list">
																<li><a href="/maintenance">Maintenance</a></li>
																<li><a href="/coming-soon">Coming Soon</a></li>
																<li><a href="/terms-condition">Terms & Condition</a></li>
																<li><a href="/privacy-policy">Privacy Policy</a></li>
																<li><a href="/components">Components</a></li>
																<li><a href="/invoices">Invoices</a></li>
																<li><a href="/invoice-view">Invoice View</a></li>
															</ul>
														</div>
														<div className="col-lg-3">
															<ul className="sub-menu-list">
																<li><a href="/voice-call">Voice Call</a></li>
																<li><a href="/video-call">Video Call</a></li>
																<li><a href="/error-404">404 Error</a></li>
																<li><a href="/error-500">500 Error</a></li>
															</ul>
														</div>
													</div>
												</div>
											</li>
										</ul>
									</li>
									<li className="has-submenu">
										<a href="#" className="main-menu">Blog <span><i className="fa-solid fa-chevron-down"></i></span></a>
										<ul className="submenu sub-menu-one sub-menu-default">
											<li><a href="/blog-list">Blog List</a></li>
											<li><a href="/blog-grid">Blog Grid</a></li>
											<li><a href="/blog-details">Blog Details</a></li>
										</ul>
									</li>
									<li className="has-submenu">
										<a href="#" className="main-menu">Admin <span><i className="fa-solid fa-chevron-down"></i></span></a>
										<ul className="submenu sub-menu-one sub-menu-default">
											<li><a href="/admin" target="_blank">Admin</a></li>
											<li><a href="/pharmacy" target="_blank">Pharmacy Admin</a></li>
										</ul>
									</li>
								</ul>
								<div className="header-items">
									{/* Item 1 */}
									<div className="about-popup-item border-0 pb-0">
										<h3 className="title">Contact Information</h3>
										<div className="support-item mb-3">
											<div className="avatar avatar-lg bg-primary rounded-circle">
												<i className="isax isax-messages-3"></i>
											</div>
											<div>
												<p className="title">General Inquiries</p>
												<h5 className="link">info@example.com</h5>
											</div>
										</div>
										<div className="support-item">
											<div className="avatar avatar-lg bg-primary rounded-circle">
												<i className="isax isax-call-calling"></i>
											</div>
											<div>
												<p className="title">Emergency Cases</p>
												<h5 className="link">+1 24565 89856</h5>
											</div>
										</div>
									</div>
									{/* Item 2 */}
									<div className="about-popup-item border-0 pb-0">
										<h3 className="title">Follow Us</h3>
										<ul className="d-flex align-items-center gap-2 social-iyem">
											<li>
												<a href="#" className="social-icon"><i className="fa-brands fa-facebook"></i></a>
											</li>
											<li>
												<a href="#" className="social-icon"><i className="fa-brands fa-x-twitter"></i></a>
											</li>
											<li>
												<a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
											</li>
											<li>
												<a href="#" className="social-icon"><i className="fa-brands fa-linkedin"></i></a>
											</li>
										</ul>
									</div>

									<div className="header-items-button">
										<a href="/login" className="btn btn-primary btn-primary-gradient"><i className="isax isax-lock-1 me-2"></i>Sign In</a>
										<a href="/register" className="btn btn-dark"><i className="isax isax-user-tick4 me-2"></i>Sign Up</a>
									</div>
								</div>
							</div>
						</div>

						<ul className="nav header-navbar-rht">
							<li>
								<a href="/login" className="btn btn-md btn-primary-gradient">
									<i className="isax isax-lock-1 me-2"></i><span>Sign Up</span> 
								</a>
							</li>
							<li>
								<a href="/register" className="btn btn-md btn-dark">
									<i className="isax isax-user-tick me-2"></i><span>Register</span> 
								</a>
							</li>
							<li>
								<a href="#" className="details-btn" data-bs-toggle="offcanvas" data-bs-target="#support_item">
									<i className="isax isax-menu5"></i>
								</a>
							</li>
						</ul>
					</nav>
				</div>
			</header>
			{/* /Header */}

		<div className="offcanvas offcanvas-offset offcanvas-end support_popup" tabIndex={-1}  id="support_item">
			<div className="offcanvas-header">
				<a href="/"><img src="/assets/img/logo.svg" alt="logo" className="img-fluid logo" /></a>
				<button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"><i className="isax isax-close-circle"></i></button>
			</div>
			
			<div className="offcanvas-body">

				{/* Item 1 */}
				<div className="about-popup-item">
					<h3 className="title">About Doccure</h3>
					<p>Modern healthcare platform designed to simplify the way patients connect with doctors, clinics & medical services.</p>
					<div className="about-img d-flex align-items-center gap-2 justify-content-between">
						<a href="/assets/img/banner/about-img-1.jpg" data-fancybox="gallery"><img src="/assets/img/banner/about-img-1.jpg" alt="about-img-1" className="img-fluid" /></a>
						<a href="/assets/img/banner/about-img-2.jpg" data-fancybox="gallery"><img src="/assets/img/banner/about-img-2.jpg" alt="about-img-1" className="img-fluid" /></a>
						<a href="/assets/img/banner/about-img-3.jpg" data-fancybox="gallery"><img src="/assets/img/banner/about-img-3.jpg" alt="about-img-1" className="img-fluid" /></a>
					</div>
				</div>
				{/* Item 2 */}
				<div className="about-popup-item">
					<h3 className="title">Our Locations</h3>
					<div className="loction-item mb-3">
						<h4 className="title">California</h4>
						<p className="location">1250 Sunset, Los Angeles, CA</p>
					</div>
					<div className="loction-item">
						<h4 className="title">Los Angeles</h4>
						<p className="location">669 Boulevard, Los Angeles</p>
					</div>
				</div>

				{/* Item 3 */}
				<div className="about-popup-item">
					<h3 className="title">Contact Information</h3>
					<div className="support-item mb-3">
						<div className="avatar avatar-lg bg-primary rounded-circle">
							<i className="isax isax-messages-3"></i>
						</div>
						<div>
							<p className="title">General Inquiries</p>
							<h5 className="link"><a href="#">info@example.com</a></h5>
						</div>
					</div>
					<div className="support-item">
						<div className="avatar avatar-lg bg-primary rounded-circle">
							<i className="isax isax-call-calling"></i>
						</div>
						<div>
							<p className="title">Emergency Cases</p>
							<h5 className="link"><a href="#">+1 24565 89856</a></h5>
						</div>
					</div>
				</div>

				{/* Item 3 */}
				<div className="about-popup-item border-0">
					<h3 className="title">Follow Us</h3>
					<ul className="d-flex align-items-center gap-2 social-iyem">
						<li>
							<a href="#" className="social-icon"><i className="fa-brands fa-facebook"></i></a>
						</li>
						<li>
							<a href="#" className="social-icon"><i className="fa-brands fa-x-twitter"></i></a>
						</li>
						<li>
							<a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
						</li>
						<li>
							<a href="#" className="social-icon"><i className="fa-brands fa-linkedin"></i></a>
						</li>
					</ul>
				</div>
			</div>
			<img src="/assets/img/bg/offcanvas-bg.png" alt="element" className="element-01" />
		</div>
    </>
  );
}

export default function Footer({ variant = "" }: { variant?: string }) {
  return (
			<footer className={`footer inner-footer ${variant}`.trim()}>
				<div className="footer-top">
					<div className="container">
						<div className="row">
							<div className="col-xl-8">
								<div className="row">
									<div className="col-lg-3 col-md-3 col-sm-6">
										<div className="footer-widget footer-menu">
											<h6 className="footer-title">Company</h6>
											<ul>
												<li><a href="/about-us">About</a></li>
												<li><a href="/search">Features</a></li>
												<li><a href="#">Works</a></li>
												<li><a href="#">Careers</a></li>
												<li><a href="#">Locations</a></li>
											</ul>
										</div>
									</div>
									<div className="col-lg-3 col-md-3 col-sm-6">
										<div className="footer-widget footer-menu">
											<h6 className="footer-title">Treatments</h6>
											<ul>
												<li><a href="/search">Dental</a></li>
												<li><a href="/search">Cardiac</a></li>
												<li><a href="/search">Spinal Cord</a></li>
												<li><a href="/search">Hair Growth</a></li>
												<li><a href="/search">Anemia & Disorder</a></li>
											</ul>
										</div>
									</div>
									<div className="col-lg-3 col-md-3 col-sm-6">
										<div className="footer-widget footer-menu">
											<h6 className="footer-title">Specialities</h6>
											<ul>
												<li><a href="/search">Transplant</a></li>
												<li><a href="/search">Cardiologist</a></li>
												<li><a href="/search">Oncology</a></li>
												<li><a href="/search">Pediatrics</a></li>
												<li><a href="/search">Gynacology</a></li>
											</ul>
										</div>
									</div>
									<div className="col-lg-3 col-md-3 col-sm-6">
										<div className="footer-widget footer-menu">
											<h6 className="footer-title">Utilites</h6>
											<ul>
												<li><a href="/pricing">Pricing</a></li>
												<li><a href="/contact-us">Contact</a></li>
												<li><a href="/contact-us">Request A Quote</a></li>
												<li><a href="#">Premium Membership</a></li>
												<li><a href="#">Integrations</a></li>
											</ul>
										</div>
									</div>
								</div>
							</div>
							<div className="col-xl-4 col-md-7">
								<div className="footer-widget">
									<h6 className="footer-title">Newsletter</h6>
									<p className="mb-2 text-dark">Subscribe & Stay Updated from the Doccure</p>
									<div className="subscribe-input">
										<form action="#">
											<input type="email" className="form-control" placeholder="Enter Email Address" />
											<button type="submit" className="btn btn-md btn-primary-gradient d-inline-flex align-items-center"><i className="isax isax-send-25 me-1"></i>Send</button>
										</form>
									</div>
									<div className="social-icon">
										<h6 className="mb-3 footer-title">Connect With Us</h6>
										<ul>
											<li>
												<a href="#"><i className="fa-brands fa-facebook"></i></a>
											</li>
											<li>
												<a href="#"><i className="fa-brands fa-x-twitter"></i></a>
											</li>
											<li>
												<a href="#"><i className="fa-brands fa-instagram"></i></a>
											</li>
											<li>
												<a href="#"><i className="fa-brands fa-linkedin"></i></a>
											</li>
											<li>
												<a href="#"><i className="fa-brands fa-pinterest"></i></a>
											</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="footer-bottom">
					<div className="container">
						{/* Copyright */}
						<div className="copyright">
							<div className="copyright-text mb-0">
								<p className="mb-0">Copyright © 2025 Doccure. All Rights Reserved</p>
							</div>
							{/* Copyright Menu */}
							<div className="copyright-menu">
								<ul className="policy-menu mb-0">
									<li><a href="#">Legal Notice</a></li>
									<li><a href="/privacy-policy">Privacy Policy</a></li>
									<li><a href="#">Refund Policy</a></li>
								</ul>
							</div>
							{/* /Copyright Menu */}
							<ul className="payment-method">
								<li><a href="#"><img src="/assets/img/icons/card-01.svg" alt="Img" /></a></li>
								<li><a href="#"><img src="/assets/img/icons/card-02.svg" alt="Img" /></a></li>
								<li><a href="#"><img src="/assets/img/icons/card-03.svg" alt="Img" /></a></li>
								<li><a href="#"><img src="/assets/img/icons/card-04.svg" alt="Img" /></a></li>
								<li><a href="#"><img src="/assets/img/icons/card-05.svg" alt="Img" /></a></li>
								<li><a href="#"><img src="/assets/img/icons/card-06.svg" alt="Img" /></a></li>
							</ul>
						</div>
						{/* /Copyright */}					
					</div>
				</div>
			</footer>
  );
}

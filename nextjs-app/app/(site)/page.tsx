export default function Home() {
  return (
    <>

			{/* Home Banner */}
			<section className="banner-section banner-sec-one">
				<div className="container">
					<div className="row align-items-center">
						<div className="col-xl-7">
							<div className="banner-content wow fadeInUp" data-wow-duration="1s">
								<div className="rating-appointment">
									<div className="avatar-list-stacked avatar-group-lg">
										<span className="avatar avatar-rounded">
											<img className="border border-white" src="/assets/img/doctors/doctor-thumb-22.jpg" alt="img" />
										</span>
										<span className="avatar avatar-rounded">
											<img className="border border-white" src="/assets/img/doctors/doctor-thumb-23.jpg" alt="img" />
										</span>
										<span className="avatar avatar-rounded">
											<img className="border border-white" src="/assets/img/doctors/doctor-thumb-24.jpg" alt="img" />
										</span>
									</div>
									<div>
										<p className="mb-1 avatar-ttile">5K+ Appointments</p>
										<div className="d-flex align-items-center">
											<div className="d-flex align-items-center">
												<i className="fa-solid fa-star me-1"></i>
												<i className="fa-solid fa-star me-1"></i>
												<i className="fa-solid fa-star me-1"></i>
												<i className="fa-solid fa-star me-1"></i>
												<i className="fa-solid fa-star me-1"></i>
											</div>
											<p className="rating ms-2">5.0 Ratings</p>
										</div>
									</div>
								</div>
								<h1 className="title">Discover Health: Find Your Trusted <span className="banner-icon"><img src="/assets/img/icons/video.svg" alt="img" /></span> Doctors Today</h1>
								<div className="search-box-one wow fadeInDown" data-wow-duration="1s">
									<form action="/search-2"> 
										<div className="search-input search-line">
											<div className="select-item">
												<i className="isax isax-main-component5"></i>
												<select className="select">
													<option>Select Speciality</option>
													<option>Cardiology</option>
													<option>Neurology</option>
													<option>Orthopedics</option>
													<option>Paediatrics</option>
													<option>Psychiatry</option>
													<option>Urology</option>
												</select>
											</div>
										</div>
										<div className="search-input search-map-line">
											<i className="isax isax-search-normal"></i>
											<div className=" mb-0">
												<input type="text" className="form-control" placeholder="Search for Medical Procedures, hospitals" /> 
											</div>
										</div>
										<div className="form-search-btn">
											<button className="btn btn-primary btn-primary-gradient" type="submit">Search</button>
										</div>
									</form>

								</div>
							</div>
						</div>
						<div className="col-xl-5">
							<div className="banner-img position-relative wow zoomIn" data-wow-duration="1s">
								<img src="/assets/img/banner/banner-doctor.svg" className="img-fluid" alt="patient-image" />

								<div className="call-info">
									<div className="call-item">
										<a href="#" className="item-1 item"><i className="isax isax-video"></i></a>
										<a href="#" className="item-2 item"><i className="isax isax-call-slash"></i></a>
										<a href="#" className="item-3 item"><i className="isax isax-microphone-2"></i></a>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="banner-bg">
					<img src="/assets/img/bg/banner-element-01.png" alt="img" className="banner-element-01" />
					<img src="/assets/img/bg/banner-element-02.png" alt="img" className="banner-element-02" />
					<img src="/assets/img/bg/banner-element-03.png" alt="img" className="banner-element-03" />
					<img src="/assets/img/bg/banner-star.svg" alt="img" className="banner-element-04" />
					<img src="/assets/img/bg/banner-star.svg" alt="img" className="banner-element-05" />
					<img src="/assets/img/bg/banner-star.svg" alt="img" className="banner-element-06" />
				</div>
			</section>
			{/* /Home Banner */}

			{/* List */}
			<div className="list-section">
				<div className="container">
					<div className="list-card card mb-0 overflow-hidden">
						<div className="card-body">
							<div className="list-wraps">
								<h6>
									<a href="/booking" className="list-item wow fadeInUp" data-wow-duration="1s">
										<div className="list-icon bg-secondary">
											<img src="/assets/img/icons/list-icon-01.svg" alt="img" />
										</div>
										Book Appointment
									</a>
								</h6>
								<h6>
									<a href="/doctor-grid" className="list-item wow fadeInUp" data-wow-duration="1.5s">
										<div className="list-icon bg-primary">
											<img src="/assets/img/icons/list-icon-02.svg" alt="img" />
										</div>
										Talk to Doctors
									</a>
								</h6>
								<h6>
									<a href="/hospitals" className="list-item wow fadeInUp" data-wow-duration="me-2">
										<div className="list-icon bg-pink">
											<img src="/assets/img/icons/list-icon-03.svg" alt="img" />
										</div>
										Hospitals & Clinics
									</a>
								</h6>
								<h6>
									<a href="/index-3" className="list-item wow fadeInUp" data-wow-duration="2.5s">
										<div className="list-icon bg-cyan">
											<img src="/assets/img/icons/list-icon-04.svg" alt="img" />
										</div>
										Healthcare
									</a>
								</h6>
								<h6>
									<a href="/index-13" className="list-item wow fadeInUp" data-wow-duration="3s">
										<div className="list-icon bg-purple">
											<img src="/assets/img/icons/list-icon-05.svg" alt="img" />
										</div>
										Medicine & Supplies
									</a>
								</h6>
								<h6>
									<a href="/index-12" className="list-item wow fadeInUp" data-wow-duration="3.5s">
										<div className="list-icon bg-orange">
											<img src="/assets/img/icons/list-icon-06.svg" alt="img" />
										</div>
										Lab Testing
									</a>
								</h6>
								<h6>
									<a href="/index-13" className="list-item wow fadeInUp" data-wow-duration="4s">
										<div className="list-icon bg-teal">
											<img src="/assets/img/icons/list-icon-07.svg" alt="img" />
										</div>
										<h6>Home Care</h6>
									</a>
								</h6>
							</div>
						</div>		
					</div>
				</div>
			</div>
			{/* /List */}

			{/* Speciality Section */}
			<section className="speciality-section section overflow-hidden">
				<div className="container">
					<div className="section-header section-header-one text-center wow fadeInUp" data-wow-duration="1s">
						<div className="title">Top Specialties</div>
						<h2 className="section-title">Highlighting the <span className="text-primary">Care & Support</span></h2>
					</div>
					<div className="speciality-slider-info">
						<div className="spciality-slider">
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-01.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-01.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Cardiology</a></h3>
									<p className="mb-0">254 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-02.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-02.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Orthopedics</a></h3>
									<p className="mb-0">151 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-03.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-03.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Neurology</a></h3>
									<p className="mb-0">176 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">							
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-04.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-04.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Pediatrics</a></h3>
									<p className="mb-0">124 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">						
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-05.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-05.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Psychiatry</a></h3>
									<p className="mb-0">112 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">													
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-06.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-06.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Endocrinology</a></h3>
									<p className="mb-0">104 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">						
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-07.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-07.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Pulmonology</a></h3>
									<p className="mb-0">41 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">						
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-08.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-08.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Urology</a></h3>
									<p className="mb-0">39 Doctors</p>
								</div>
							</div>
							<div className="slide-item wow fadeInUp" data-wow-duration="1s">
								<div className="spaciality-item">
									<div className="spaciality-img">
										<img src="/assets/img/specialities/speciality-03.jpg" alt="img" />
										<span className="spaciality-icon">
											<img src="/assets/img/specialities/speciality-icon-03.svg" alt="img" />
										</span>
									</div>
									<h3 className="custom-title"><a href="/doctor-grid">Neurology</a></h3>
									<p className="mb-0">176 Doctors</p>
								</div>
							</div>
						</div>

						<div className="slide-btn">
							<button type="button" className="slick-arrow spciality-prev"><i className="isax isax-arrow-left"></i></button>
							<button type="button" className="slick-arrow spciality-next"><i className="isax isax-arrow-right-1"></i></button>
						</div>
					</div>
				</div>
			</section>
			{/* /Speciality Section */}

			{/* Doctor Section */}
			<section className="doctor-section section">
				<div className="container">
					<div className="section-header section-header-one text-center wow fadeInUp" data-wow-duration="1s">
						<div className="title">Featured Doctors</div>
						<h2 className="section-title"> Our <span className="text-primary">Highlighted </span>Doctor</h2>
					</div>

					<div className="doctors-slider">

						{/* Item 1 */}
						<div className="slide-item wow fadeInUp" data-wow-duration="1s">
							<div className="card doctor-item">
								<div className="card-img card-img-hover">
									<a href="/doctor-profile"><img src="/assets/img/doctor-grid/doctor-grid-01.jpg" alt="" /></a>
									<div className="grid-overlay-item">
										<span className="badge bg-orange"><i className="fa-solid fa-star me-1"></i>5.0</span>
										<a href="javascript:void(0)" className="fav-icon">
											<i className="fa fa-heart"></i>
										</a>
									</div>
								</div>
								<div className="card-body p-0">
									<div className="d-flex active-bar">
										<a href="#" className="text-indigo fw-medium fs-14">Psychologist</a>
										<span className="badge bg-success-light d-inline-flex align-items-center">
											<i className="fa-solid fa-circle fs-5 me-1"></i>
											Available
										</span>
									</div>
									<div className="doctor-info">
										<div className="doctor-info-detail">
											<h3 className="mb-1 custom-title"><a href="/doctor-profile">Dr. Michael Brown</a></h3>
											<div className="doctor-location">
												<p className="location-title"><i className="isax isax-location me-2"></i>Minneapolis, MN</p>
												<i className="fa-solid fa-circle dot"></i>
												<span className="location-date">30 Min</span>
											</div>
										</div>
										<div className="doctor-footer">
											<div>
												<p className="mb-1">Consultation Fees</p>
												<div className="price">$650</div>
											</div>
											<a href="/booking" className="btn btn-md book-btn">
												<i className="isax isax-calendar-1 icon-1"></i>
												<i className="isax isax-export-3 icon-2"></i>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Item 2 */}
						<div className="slide-item wow fadeInUp" data-wow-duration="1.5s">
							<div className="card doctor-item">
								<div className="card-img card-img-hover">
									<a href="/doctor-profile"><img src="/assets/img/doctor-grid/doctor-grid-02.jpg" alt="" /></a>
									<div className="grid-overlay-item">
										<span className="badge bg-orange"><i className="fa-solid fa-star me-1"></i>4.6</span>
										<a href="javascript:void(0)" className="fav-icon">
											<i className="fa fa-heart"></i>
										</a>
									</div>
								</div>
								<div className="card-body p-0">
									<div className="active-bar active-bar-pink">
										<a href="/booking-1" className="text-pink fw-medium fs-14">Pediatrician</a>
										<span className="badge bg-success-light d-inline-flex align-items-center">
											<i className="fa-solid fa-circle fs-5 me-1"></i>
											Available
										</span>
									</div>
									<div className="doctor-info">
										<div className="doctor-info-detail">
											<h3 className="mb-1 custom-title"><a href="/doctor-profile">Dr. Nicholas Tello</a></h3>
											<div className="doctor-location">
												<p className="location-title"><i className="isax isax-location me-2"></i>Ogden, IA</p>
												<i className="fa-solid fa-circle dot"></i>
												<span className="location-date">60 Min</span>
											</div>
										</div>
										<div className="doctor-footer">
											<div>
												<p className="mb-1">Consultation Fees</p>
												<div className="price">$350</div>
											</div>
											<a href="/booking" className="btn btn-md book-btn">
												<i className="isax isax-calendar-1 icon-1"></i>
												<i className="isax isax-export-3 icon-2"></i>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Item 3 */}
						<div className="slide-item wow fadeInUp" data-wow-duration="2s">
							<div className="card doctor-item">
								<div className="card-img card-img-hover">
									<a href="/doctor-profile"><img src="/assets/img/doctor-grid/doctor-grid-03.jpg" alt="" /></a>
									<div className="grid-overlay-item">
										<span className="badge bg-orange"><i className="fa-solid fa-star me-1"></i>4.8</span>
										<a href="javascript:void(0)" className="fav-icon">
											<i className="fa fa-heart"></i>
										</a>
									</div>
								</div>
								<div className="card-body p-0">
									<div className="active-bar active-bar-teal">
										<a href="#" className="text-teal fw-medium fs-14">Neurologist</a>
										<span className="badge bg-success-light d-inline-flex align-items-center">
											<i className="fa-solid fa-circle fs-5 me-1"></i>
											Available
										</span>
									</div>
									<div className="doctor-info">
										<div className="doctor-info-detail">
											<h3 className="mb-1 custom-title"><a href="/doctor-profile">Dr. Harold Bryant</a></h3>
											<div className="doctor-location">
												<p className="location-title"><i className="isax isax-location me-2"></i>Winona, MS</p>
												<i className="fa-solid fa-circle dot"></i>
												<span className="location-date">30 Min</span>
											</div>
										</div>
										<div className="doctor-footer">
											<div>
												<p className="mb-1">Consultation Fees</p>
												<div className="price">$500</div>
											</div>
											<a href="/booking" className="btn btn-md book-btn">
												<i className="isax isax-calendar-1 icon-1"></i>
												<i className="isax isax-export-3 icon-2"></i>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Item 4 */}
						<div className="slide-item wow fadeInUp" data-wow-duration="2.5s">
							<div className="card doctor-item">
								<div className="card-img card-img-hover">
									<a href="/doctor-profile"><img src="/assets/img/doctor-grid/doctor-grid-04.jpg" alt="" /></a>
									<div className="grid-overlay-item">
										<span className="badge bg-orange"><i className="fa-solid fa-star me-1"></i>4.8</span>
										<a href="javascript:void(0)" className="fav-icon">
											<i className="fa fa-heart"></i>
										</a>
									</div>
								</div>
								<div className="card-body p-0">
									<div className="active-bar active-bar-info">
										<a href="#" className="text-info fw-medium fs-14">Cardiologist</a>
										<span className="badge bg-success-light d-inline-flex align-items-center">
											<i className="fa-solid fa-circle fs-5 me-1"></i>
											Available
										</span>
									</div>
									<div className="doctor-info">
										<div className="doctor-info-detail">
											<h3 className="mb-1 custom-title"><a href="/doctor-profile">Dr. Sandra Jones</a></h3>
											<div className="doctor-location">
												<p className="location-title"><i className="isax isax-location me-2"></i>Beckley, WV</p>
												<i className="fa-solid fa-circle dot"></i>
												<span className="location-date">30 Min</span>
											</div>
										</div>
										<div className="doctor-footer">
											<div>
												<p className="mb-1">Consultation Fees</p>
												<div className="price">$550</div>
											</div>
											<a href="/booking" className="btn btn-md book-btn">
												<i className="isax isax-calendar-1 icon-1"></i>
												<i className="isax isax-export-3 icon-2"></i>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Item 5 */}
						<div className="slide-item wow fadeInUp" data-wow-duration="3s">
							<div className="card doctor-item">
								<div className="card-img card-img-hover">
									<a href="/doctor-profile"><img src="/assets/img/doctor-grid/doctor-grid-05.jpg" alt="" /></a>
									<div className="grid-overlay-item d-flex align-items-center justify-content-between">
										<span className="badge bg-orange"><i className="fa-solid fa-star me-1"></i>4.2</span>
										<a href="javascript:void(0)" className="fav-icon">
											<i className="fa fa-heart"></i>
										</a>
									</div>
								</div>
								<div className="card-body p-0">
									<div className="active-bar active-bar-teal">
										<a href="#" className="text-teal fw-medium fs-14">Neurologist</a>
										<span className="badge bg-success-light d-inline-flex align-items-center">
											<i className="fa-solid fa-circle fs-5 me-1"></i>
											Available
										</span>
									</div>
									<div className="doctor-info">
										<div className="doctor-info-detail">
											<h3 className="mb-1 custom-title"><a href="/doctor-profile">Dr. Charles Scott</a></h3>
											<div className="doctor-location">
												<p className="location-title"><i className="isax isax-location me-2"></i>Hamshire, TX</p>
												<i className="fa-solid fa-circle dot"></i>
												<span className="location-date">30 Min</span>
											</div>
										</div>
											<div className="doctor-footer">
												<div>
													<p className="mb-1">Consultation Fees</p>
												<div className="price">$600</div>
											</div>
											<a href="/booking" className="btn btn-md book-btn">
												<i className="isax isax-calendar-1 icon-1"></i>
												<i className="isax isax-export-3 icon-2"></i>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* /Doctor Section */}

			{/* Services Section */}
			<section className="services-section wow fadeInUp" data-wow-duration="1s">
				<div className="horizontal-slide d-flex" data-direction="right" data-speed="slow">
					<div className="slide-list d-flex gap-4">
						<div className="services-slide">
							<h6><a href="#">Multi Speciality Treatments & Doctors</a></h6>
						</div>
						<div className="services-slide">
							<h6><a href="#">Lab Testing Services</a></h6>
						</div>
						<div className="services-slide">
							<h6><a href="#">Medecines & Supplies</a></h6>
						</div>
						<div className="services-slide">
							<h6><a href="#">Hospitals & Clinics</a></h6>
						</div>
						<div className="services-slide">
							<h6><a href="#">Health Care Services</a></h6>
						</div>
						<div className="services-slide">
							<h6><a href="#">Talk to Doctors</a></h6>
						</div>
						<div className="services-slide">
							<h6><a href="#">Home Care Services</a></h6>
						</div>
					</div>
				</div>
			</section>
			{/* /Services Section */}

			{/* Reasons Section */}
			<section className="reason-section section">
				<div className="container">
					<div className="section-header section-header-one text-center wow fadeInUp" data-wow-duration="1s">
						<div className="title">Why Book With Us</div>
						<h2 className="section-title"> Compelling  <span className="text-primary">Reasons  </span>to Choose</h2>
					</div>
					<div className="row g-4 justify-content-center">
						<div className="col-lg-4 col-md-6">
							<div className="reason-item wow fadeInUp" data-wow-duration="1s">
								<div className="avatar bg-soft-orange">
									<i className="isax isax-tag-user5 text-orange"></i>
								</div>
								<h3 className="custom-title">Follow-Up Care</h3>
								<p>We ensure continuity of care through regular follow-ups and communication, helping you stay on track with health goals.</p>
							</div>
						</div>
						<div className="col-lg-4 col-md-6">
							<div className="reason-item wow fadeInUp" data-wow-duration="1s">
								<div className="avatar bg-soft-primary">
									<i className="isax isax-voice-cricle text-primary"></i>
								</div>
								<h3 className="custom-title">Patient-Centered</h3>
								<p>We prioritize your comfort and preferences, tailoring our services to meet your individual needs and Care from Our Experts</p>
							</div>
						</div>
						<div className="col-lg-4 col-md-6">
							<div className="reason-item wow fadeInUp" data-wow-duration="1s">
								<div className="avatar bg-light">
									<i className="isax isax-wallet-add-15 text-cyan"></i>
								</div>
								<h3 className="custom-title">Convenient Access</h3>
								<p>Easily book appointments online or through our dedicated customer service team, with flexible hours to fit your schedule.</p>
							</div>
						</div>
					</div>
				</div>
				<img src="/assets/img/bg/reason-bg-one.png" alt="element" className="img-fluid element-01" />
				<img src="/assets/img/bg/reason-bg-two.png" alt="element" className="img-fluid element-02" />
			</section>
			{/* /Reasons Section */}

			{/* Bookus Section */}
			<section className="bookus-section bg-dark section">
				<div className="container">
					<div className="row align-items-center g-4">
						<div className="col-lg-6">
							<div className="bookus-img pe-lg-4">
								<div className="row g-3">
									<div className="col-md-12 wow fadeInUp" data-wow-duration="1s">
										<img src="/assets/img/book-01.jpg" alt="img" className="img-fluid img-1" />
									</div>
									<div className="col-sm-6 wow fadeInUp" data-wow-duration="1s">
										<img src="/assets/img/book-02.jpg" alt="img" className="img-fluid img-1" />
									</div>
									<div className="col-sm-6 wow fadeInUp" data-wow-duration="1s">
										<img src="/assets/img/book-03.jpg" alt="img" className="img-fluid img-1" />
									</div>
								</div>

								<a href="https://youtu.be/MyQxnFgPgQU?si=Z9y2WdynImbFnqL2" data-fancybox>
									<button className="animate-button" data-text="Play Video · Play Video ·">
										<p className="button-text"></p>
										<span className="button-circle">
											<i className="isax isax-play"></i>
										</span>
									</button>
								</a>
							</div>
						</div>
						<div className="col-lg-6">
							<div className="section-header section-header-one wow fadeInUp" data-wow-duration="1s">
								<div className="title">About Us</div>
								<h2 className="section-title"> We are committed to <br /> understanding your <span className="text-gradient">unique <br /> needs and delivering care. </span></h2>
								<p>As a trusted health as a trusted healthcare provider in our community, we are passionate about promoting health and wellness beyond the clinic.</p>
							</div>
							<div className="faq-info wow fadeInUp" data-wow-duration="1s">
								<div className="accordion" id="faq-details">

									{/* FAQ Item */}
									<div className="accordion-item">
										<h3 className="accordion-header" id="headingTen">
											<a href="#" className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="true">
												 Our Vision
											</a>
										</h3>
										<div id="collapseSix" className="accordion-collapse collapse show" data-bs-parent="#faq-details">
											<div className="accordion-body">
												<div className="accordion-content">
													<p>We envision a community where everyone has access to high-quality healthcare and the resources they need to lead healthy, fulfilling lives.</p>
												</div> 
											</div>
										</div>
									</div>
									{/* /FAQ Item */}

									{/* FAQ Item */}
									<div className="accordion-item">
										<h3 className="accordion-header" id="headingEleven">
											<a href="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-controls="collapseSeven">
												Our Mission
											</a>
										</h3>
										<div id="collapseSeven" className="accordion-collapse collapse" data-bs-parent="#faq-details">
											<div className="accordion-body">
												<div className="accordion-content">
													<p>We envision a community where everyone has access to high-quality healthcare and the resources they need to lead healthy, fulfilling lives.</p>
												</div> 
											</div>
										</div>
									</div>
									{/* /FAQ Item */}
								</div>
							</div>
						</div>
					</div>
					<div className="bookus-sec">
						<div className="row g-5">
							<div className="col-xl-3 col-md-6">
								<div className="book-item wow fadeInUp" data-wow-duration="1s">
									<div className="book-icon bg-primary">
										<i className="isax isax-search-normal5"></i>
									</div>
									<div className="book-info">
										<h3 className="custom-title">Search For Doctors</h3>
										<p>Search for a doctor based on specialization, location, or availability for your Treatements</p>
									</div>
									<div className="way-icon">
										<img src="/assets/img/icons/way-icon.svg" alt="img" />
									</div>
									<div className="book-no">
										<h4>01</h4>
									</div>
								</div>
							</div>
							<div className="col-xl-3 col-md-6">
								<div className="book-item wow fadeInUp" data-wow-duration="1.5s">
									<div className="book-icon bg-orange">
										<i className="isax isax-security-user5"></i>
									</div>
									<div className="book-info">
										<h3 className="custom-title">Check Doctor Profile</h3>
										<p>Explore detailed doctor profiles on our platform to make informed healthcare decisions.</p>
									</div>
									<div className="way-icon">
										<img src="/assets/img/icons/way-icon.svg" alt="img" />
									</div>
									<div className="book-no">
										<h4>02</h4>
									</div>
								</div>
							</div>
							<div className="col-xl-3 col-md-6">
								<div className="book-item wow fadeInUp" data-wow-duration="2s">
									<div className="book-icon bg-cyan">
										<i className="isax isax-calendar5"></i>
									</div>
									<div className="book-info">
										<h3 className="custom-title">Schedule Appointment</h3>
										<p>After choose your preferred doctor, select a convenient time slot, & confirm your appointment.</p>
									</div>
									<div className="way-icon">
										<img src="/assets/img/icons/way-icon.svg" alt="img" />
									</div>
									<div className="book-no">
										<h4>03</h4>
									</div>
								</div>
							</div>
							<div className="col-xl-3 col-md-6">
								<div className="book-item wow fadeInUp" data-wow-duration="2.5s">
									<div className="book-icon bg-indigo">
										<i className="isax isax-blend5"></i>
									</div>
									<div className="book-info">
										<h3 className="custom-title">Get Your Solution</h3>
										<p>Discuss your health with the doctor and the personalized advice & with solution.</p>
									</div>
									<div className="book-no">
										<h4>04</h4>
									</div>
								</div>
							</div>
						</div>		
					</div>		
				</div>
				<img src="/assets/img/bg/aboutus-bg.png" alt="element" className="element-01" />
				<img src="/assets/img/bg/aboutus-bg-one.png" alt="element" className="element-02" />
			</section>
			{/* /Bookus Section */}
			
			{/* Testimonial Section */}
			<section className="testimonial-section-one section">
				<div className="container">
					<div className="section-header section-header-one text-center wow fadeInUp" data-wow-duration="1s">
						<div className="title">Testimonials</div>
						<h2 className="section-title"> 15k Users <span className="text-primary">Trust Doccure </span>Worldwide </h2>
					</div>

					{/* Testimonial Slider */}
					<div className="testimonials-slider ">
						{/* Item 1 */}
						<div className="slide-item">
							<div className="testimonials-item wow fadeInUp" data-wow-duration="1s">
								<div className="testimonials-info">
									<div className="review-star justify-content-between">
										<div className="rating d-flex">
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled"></i>
										</div>
										<span>
											<img src="/assets/img/icons/quote-icon.svg" alt="img" />
										</span>
									</div>
									<div className="testimonial-content">
										<h3 className="title">Nice Treatment</h3>
										<p className="description">I had a wonderful experience the staff was friendly and attentive, and Dr. Smith took the time to explain everything clearly.</p>
									</div>
									<div className="testimonial-author">
										<a href="#" className="avatar avatar-lg">
											<img src="/assets/img/patients/patient22.jpg" className="rounded-circle" alt="img" />
										</a>
										<div>
											<p className="author-name"><a href="#">Deny Hendrawan</a></p>
											<p className="author-location">United States</p>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Item 2 */}
						<div className="slide-item">
							<div className="testimonials-item wow fadeInUp" data-wow-duration="2s">
								<div className="testimonials-info">
									<div className="review-star justify-content-between">
										<div className="rating d-flex">
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled"></i>
										</div>
										<span>
											<img src="/assets/img/icons/quote-icon.svg" alt="img" />
										</span>
									</div>
									<div className="testimonial-content">
										<h3 className="title">Nice Support</h3>
										<p className="description">My experience was excellent. The staff was polite and attentive, and the doctor took the time to explain every step clearly.</p>
									</div>
									<div className="testimonial-author">
										<a href="#" className="avatar avatar-lg">
											<img src="/assets/img/patients/patient2.jpg" className="rounded-circle" alt="img" />
										</a>
										<div>
											<p className="author-name"><a href="#">Brooks Steave</a></p>
											<p className="author-location">Dallas, CA</p>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Item 3 */}
						<div className="slide-item">
							<div className="testimonials-item wow fadeInUp" data-wow-duration="3s">
								<div className="testimonials-info">
									<div className="review-star justify-content-between">
										<div className="rating d-flex">
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled"></i>
										</div>
										<span>
											<img src="/assets/img/icons/quote-icon.svg" alt="img" />
										</span>
									</div>
									<div className="testimonial-content">
										<h3 className="title">Excellent Service</h3>
										<p className="description">I had a wonderful experience the staff was friendly and attentive, and Dr. Smith took the time to explain everything clearly.</p>
									</div>
									<div className="testimonial-author">
										<a href="#" className="avatar avatar-lg">
											<img src="/assets/img/patients/patient23.jpg" className="rounded-circle" alt="img" />
										</a>
										<div>
											<p className="author-name"><a href="#">Sofia Doe</a></p>
											<p className="author-location">Los Boston, USA</p>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Item 4 */}
						<div className="slide-item">
							<div className="testimonials-item wow fadeInUp" data-wow-duration="4s">
								<div className="testimonials-info">
									<div className="review-star justify-content-between">
										<div className="rating d-flex">
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled me-1"></i>
											<i className="fa-solid fa-star filled"></i>
										</div>
										<span>
											<img src="/assets/img/icons/quote-icon.svg" alt="img" />
										</span>
									</div>
									<div className="testimonial-content">
										<h3 className="title">Good Hospitability</h3>
										<p className="description">Genuinely cares about his patients. He helped me understand my condition and worked with me to create a plan.</p>
									</div>
									<div className="testimonial-author">
										<a href="#" className="avatar avatar-lg">
											<img src="/assets/img/patients/patient21.jpg" className="rounded-circle" alt="img" />
										</a>
										<div>
											<p className="author-name"><a href="#">Johnson DWayne</a></p>
											<p className="author-location">San Francisco, CA</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						
					</div>
					{/* /Testimonial Slider */}

					{/* Counter */}
					<div className="testimonial-counter">
						<div className="row row-cols-2 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-4">
							<div className="counter-item text-center wow fadeInUp" data-wow-duration="1s">
								<h4 className="display-6 success-count"><span className="count-digit">500</span>+</h4>
								<p>Doctors Available</p>
							</div>
							<div className="counter-item text-center wow fadeInUp" data-wow-duration="1s">
								<h4 className="display-6 secondary-count"><span className="count-digit">18</span>+</h4>
								<p>Specialities</p>
							</div>
							<div className="counter-item text-center wow fadeInUp" data-wow-duration="1s">
								<h4 className="display-6 purple-count"><span className="count-digit">30</span>K</h4>
								<p>Bookings Done</p>
							</div>
							<div className="counter-item text-center wow fadeInUp" data-wow-duration="1s">
								<h4 className="display-6 pink-count"><span className="count-digit">97</span>+</h4>
								<p>Hospitals & Clinic</p>
							</div>
							<div className="counter-item text-center wow fadeInUp" data-wow-duration="1s">
								<h4 className="display-6 warning-count"><span className="count-digit">317</span>+</h4>
								<p>Lab Tests Available</p>
							</div>
						</div>
					</div>
					{/* /Counter */}

				</div>
			</section>
			{/* /Testimonial Section */}

			{/* Company Section */}
			<div className="company-section section bg-dark wow fadeInUp" data-wow-duration="1s">
				<div className="container">
					<div className="section-header text-center ">
						<p className="text-light m-0 fw-semibold">Trusted Partners with Doccure</p>
					</div>
					<div className="company-slider">
						<div className="slide-item">
							<img src="/assets/img/company/company-01.svg" alt="img" />
						</div>
						<div className="slide-item">
							<img src="/assets/img/company/company-02.svg" alt="img" />
						</div>
						<div className="slide-item">
							<img src="/assets/img/company/company-03.svg" alt="img" />
						</div>
						<div className="slide-item">
							<img src="/assets/img/company/company-04.svg" alt="img" />
						</div>
						<div className="slide-item">
							<img src="/assets/img/company/company-05.svg" alt="img" />
						</div>
						<div className="slide-item">
							<img src="/assets/img/company/company-06.svg" alt="img" />
						</div>
						<div className="slide-item">
							<img src="/assets/img/company/company-07.svg" alt="img" />
						</div>
					</div>
				</div>
			</div>
			{/* /Company Section */}

			{/* FAQ Section */}
			<section className="faq-section-one section">
				<div className="container">
					<div className="section-header section-header-one text-center wow fadeInUp" data-wow-duration="1s">
						<div className="title">FAQ'S</div>
						<h2 className="section-title"> Your Questions are  <span className="text-primary">Answered </span> </h2>
					</div>

					<div className="row">
						<div className="col-md-10 mx-auto">
							<div className="faq-info wow zoomIn" data-wow-duration="1s">
								<div className="accordion" id="faq-details-one">
		
									{/* FAQ Item */}
									<div className="accordion-item">
										<h3 className="accordion-header" id="headingOne">
											<a href="#" className="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
												How do I book an appointment with a doctor?
											</a>
										</h3>
										<div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#faq-details-one">
											<div className="accordion-body">
												<div className="accordion-content">
													<p>Yes, simply visit our website and log in or create an account. Search for a doctor based on specialization, location, or availability & confirm your booking.</p>
												</div> 
											</div>
										</div>
									</div>
									{/* /FAQ Item */}
		
									{/* FAQ Item */}
									<div className="accordion-item">
										<h3 className="accordion-header" id="headingTwo">
											<a href="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
												Can I request a specific doctor when booking my appointment? 
											</a>
										</h3>
										<div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#faq-details-one">
											<div className="accordion-body">
												<div className="accordion-content">
													<p>Yes, you can usually request a specific doctor when booking your appointment, though availability may vary based on their schedule.</p>
												</div>
											</div>
										</div>
									</div>
									{/* /FAQ Item */}
		
									{/* FAQ Item */}
									<div className="accordion-item">
										<h3 className="accordion-header" id="headingThree">
											<a href="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
												What should I do if I need to cancel or reschedule my appointment?
											</a>
										</h3>
										<div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#faq-details-one">
											<div className="accordion-body">
												<div className="accordion-content">
													<p>If you need to cancel or reschedule your appointment, contact the doctor as soon as possible to inform them and to reschedule for another available time slot.</p>
												</div>
											</div>
										</div>
									</div>
									{/* /FAQ Item */}
		
									{/* FAQ Item */}
									<div className="accordion-item">
										<h3 className="accordion-header" id="headingFour">
											<a href="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
												What if I'm running late for my appointment?
											</a>
										</h3>
										<div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#faq-details-one">
											<div className="accordion-body">
												<div className="accordion-content">
													<p>If you know you will be late, it's courteous to call the doctor's office and inform them. Depending on their policy and schedule, they may be able to accommodate you or reschedule your appointment.</p>
												</div>
											</div>
										</div>
									</div>
									{/* /FAQ Item */}

									{/* FAQ Item */}
									<div className="accordion-item">
										<h3 className="accordion-header" id="headingFive">
											<a href="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
												Can I book appointments for family members or dependents?
											</a>
										</h3>
										<div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#faq-details-one">
											<div className="accordion-body">
												<div className="accordion-content">
													<p>Yes, in many cases, you can book appointments for family members or dependents. However, you may need to provide their personal information and consent to do so.</p>
												</div>
											</div>
										</div>
									</div>
									{/* /FAQ Item */}
												
								</div>
							</div>

						</div>
					</div>
				</div>
				<img src="/assets/img/bg/faq-bg.png" alt="element" className="img-fluid element-01" />
				<img src="/assets/img/bg/faq-bg-one.png" alt="element" className="img-fluid element-02" />
			</section>
			{/* /FAQ Section */}

			{/* App Section */}
			<section className="app-section app-sec-one p-0">
				<div className="container">
					<div className="app-bg">
						<div className="row">
							<div className="col-lg-6 col-md-12">
								<div className="app-content d-flex flex-column justify-content-center">

									<div className="section-header section-header-one wow fadeInUp" data-wow-duration="1s">
										<p className="mt-0 mb-0">Working for Your Better Health.</p>
										<h2 className="section-title"> Download the Doccure App today! </h2>
									</div>
									<div className="google-imgs wow fadeInUp" data-wow-duration="1s">
										<a href="#"><img src="/assets/img/icons/app-store.svg" alt="img" /></a>
										<a href="#"><img src="/assets/img/icons/google-play.svg" alt="img" /></a>
									</div>
								</div>
							</div>
							<div className="col-lg-6 col-md-12 wow fadeInUp" data-wow-duration="1s">
								<div className="mobile-img">
									<img src="/assets/img/mobile-img.png" className="img-fluid" alt="img" />
								</div>
							</div>
						</div>
						<div className="app-bgs">
							<img src="/assets/img/bg/app-bg-02.png" alt="img" className="app-bg-01" />
							<img src="/assets/img/bg/app-bg-03.png" alt="img" className="app-bg-02" />
							<img src="/assets/img/bg/app-bg-04.png" alt="img" className="app-bg-03" />
						</div>
					</div>
				</div>
			</section>
			{/* /App Section */}

			{/* Article Section */}
			<section className="article-section section">
				<div className="container">

					<div className="section-header section-header-one text-center wow fadeInUp" data-wow-duration="1s">
						<div className="title">Recent Blogs</div>
						<h2 className="section-title"> Stay Updated With Our  <span className="text-primary">Latest Articles </span> </h2>
					</div>

					{/* start row */}
					<div className="row g-4">

						{/* start itme */}
						<div className="col-lg-6">
							<div className="article-item wow fadeInUp" data-wow-duration="1s">
								<div className="article-img">
									<a href="/blog-details">
										<img src="/assets/img/blog/article-01.jpg" className="img-fluid" alt="img" />
									</a>
									<div className="date-icon">
										<span>15</span>May
									</div>
								</div>
								<div className="article-info">
									<span className="badge badge-cyan mb-2">Treatments</span>
									<h3 className="mb-1 custom-title"><a href="/blog-details">Understanding and Preventing Glaucoma: A Detailed Guide</a></h3>
									<p>Glaucoma is a leading cause of blind worldwide, yet many....</p>
									<a href="#" className="link">Read More</a>
								</div>
							</div>
						</div>

						{/* start itme */}
						<div className="col-lg-6">
							<div className="article-item wow fadeInUp" data-wow-duration="2s">
								<div className="article-img">
									<a href="/blog-details">
										<img src="/assets/img/blog/article-02.jpg" className="img-fluid" alt="img" />
									</a>
									<div className="date-icon">
										<span>18</span>May
									</div>
								</div>
								<div className="article-info">
									<span className="badge badge-cyan mb-2">Neurology</span>
									<h3 className="mb-1 custom-title"><a href="/blog-details">Understanding and Preventing Glaucoma: A Detailed Guide</a></h3>
									<p>Discover the intersection of technology and neurology, transforming....</p>
									<a href="#" className="link">Read More</a>
								</div>
							</div>
						</div>

					</div>	
					{/* end row */}

					<div className="text-center load-item wow fadeInUp" data-wow-duration="1s">
						<a href="/blog-grid" className="btn btn-dark d-inline-flex align-items-center">View All Articles<i className="isax isax-arrow-right-3 ms-2"></i></a>
					</div>			
				</div>
			</section>
			{/* /Article Section */}

			{/* Info Section */}
			<section className="info-section">
				<div className="container">					
					<div className="contact-info">
						<div className="info-col">
							<div className="wow fadeInUp" data-wow-duration="1s">
								<h3 className="info-title">Working for Your Better Health.</h3>
							</div>
							<div className="support-info wow fadeInUp" data-wow-duration="1s">
								<div className="con-info">
									<span className="con-icon">
										<i className="isax isax-headphone5"></i>
									</span>
									<div className="con-details">
										<p className="title">Customer Support</p>
										<p className="description">+1 56589 54598</p>
									</div>
								</div>
								<div className="con-info">
									<span className="con-icon">
										<i className="isax isax-message-25"></i>
									</span>
									<div className="con-details">
										<p className="title">Drop Us an Email</p>
										<p className="description">info1256@example.com</p>
									</div>
								</div>
							</div>
						</div>
						<img src="/assets/img/bg/info-bg.png" alt="element" className="img-fluid element-01" />
					</div>
				</div>
			</section>
			{/* /Info Section */}

    </>
  );
}

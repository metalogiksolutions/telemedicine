import Script from "next/script";
import DoctorSidebar from "@/components/site/DoctorSidebar";

export default function Appointments() {
  return (
    <>
			<link rel="stylesheet" href="/assets/plugins/daterangepicker/daterangepicker.css" />

			{/* Breadcrumb */}
			<div className="breadcrumb-bar">
				<div className="container">
					<div className="row align-items-center inner-banner">
						<div className="col-md-12 col-12 text-center">
							<nav aria-label="breadcrumb" className="page-breadcrumb">
								<ol className="breadcrumb">
									<li className="breadcrumb-item"><a href="/"><i className="isax isax-home-15"></i></a></li>
									<li className="breadcrumb-item" aria-current="page">Doctor</li>
									<li className="breadcrumb-item active">Appointments</li>
								</ol>
								<h2 className="breadcrumb-title">Appointments</h2>
							</nav>
						</div>
					</div>
				</div>
				<div className="breadcrumb-bg">
					<img src="/assets/img/bg/breadcrumb-bg-01.png" alt="img" className="breadcrumb-bg-01" />
					<img src="/assets/img/bg/breadcrumb-bg-02.png" alt="img" className="breadcrumb-bg-02" />
					<img src="/assets/img/bg/breadcrumb-icon.png" alt="img" className="breadcrumb-bg-03" />
					<img src="/assets/img/bg/breadcrumb-icon.png" alt="img" className="breadcrumb-bg-04" />
				</div>
			</div>
			{/* /Breadcrumb */}
			
			{/* Page Content */}
			<div className="content">
				<div className="container">

					<div className="row">
						<div className="col-lg-4 col-xl-3 theiaStickySidebar">
							
							{/* Profile Sidebar */}
							<DoctorSidebar />
							{/* /Profile Sidebar */}
							
						</div>
						
						<div className="col-lg-8 col-xl-9">
							<div className="dashboard-header">
								<h3>Appointments</h3>
								<ul className="header-list-btns">
									<li>
										<div className="input-block dash-search-input">
											<input type="text" className="form-control" placeholder="Search" />
											<span className="search-icon"><i className="isax isax-search-normal"></i></span>
										</div>
									</li>
									<li>
										<div className="view-icons">
											<a href="/appointments" className="active"><i className="isax isax-grid-7"></i></a>
										</div>
									</li>
									<li>
										<div className="view-icons">
											<a href="/doctor-appointments-grid"><i className="fa-solid fa-th"></i></a>
										</div>
									</li>
									<li>
										<div className="view-icons">
											<a href="#"><i className="isax isax-calendar-tick"></i></a>
										</div>
									</li>
								</ul>
							</div>
							<div className="appointment-tab-head">
								<div className="appointment-tabs">
									<ul className="nav nav-pills inner-tab " id="pills-tab" role="tablist">
										<li className="nav-item" role="presentation">
											<button className="nav-link active" id="pills-upcoming-tab" data-bs-toggle="pill" data-bs-target="#pills-upcoming" type="button" role="tab" aria-controls="pills-upcoming" aria-selected="false">Upcoming<span>21</span></button>
										</li>	
										<li className="nav-item" role="presentation">
											<button className="nav-link" id="pills-cancel-tab" data-bs-toggle="pill" data-bs-target="#pills-cancel" type="button" role="tab" aria-controls="pills-cancel" aria-selected="true">Cancelled<span>16</span></button>
										</li>
										<li className="nav-item" role="presentation">
											<button className="nav-link" id="pills-complete-tab" data-bs-toggle="pill" data-bs-target="#pills-complete" type="button" role="tab" aria-controls="pills-complete" aria-selected="true">Completed<span>214</span></button>
										</li>
									</ul>
								</div>
								<div className="filter-head">
									<div className="position-relative daterange-wraper me-2">
										<div className="input-groupicon calender-input">
											<input type="text" className="form-control  date-range bookingrange" placeholder="From Date - To Date " />
										</div>
										<i className="isax isax-calendar-1"></i>
									</div>
									<div className="form-sorts dropdown">
										<a href="javascript:void(0);" className="dropdown-toggle" id="table-filter"><i className="isax isax-filter me-2"></i>Filter By</a>
										<div className="filter-dropdown-menu">
											<div className="filter-set-view">
												<div className="accordion" id="accordionExample">
													<div className="filter-set-content">
														<div className="filter-set-content-head">
															<a href="#" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">Name<i className="fa-solid fa-chevron-right"></i></a>
														</div>
														<div className="filter-set-contents accordion-collapse collapse show" id="collapseTwo" data-bs-parent="#accordionExample">
															<ul>
																<li>
																	<div className="input-block dash-search-input w-100">
																		<input type="text" className="form-control" placeholder="Search" />
																		<span className="search-icon"><i className="fa-solid fa-magnifying-glass"></i></span>
																	</div>
																</li>
															</ul>
														</div>
													</div>
													<div className="filter-set-content">
														<div className="filter-set-content-head">
															<a href="#" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">Appointment Type<i className="fa-solid fa-chevron-right"></i></a>
														</div>
														<div className="filter-set-contents accordion-collapse collapse show" id="collapseOne" data-bs-parent="#accordionExample">
															<ul>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" defaultChecked />
																			<span className="checkmarks"></span>
																			<span className="check-title">All Type</span>
																		</label>
																	</div>																
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">Video Call</span>
																		</label>
																	</div>																
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">Audio Call</span>
																		</label>
																	</div>																
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">Chat</span>
																		</label>
																	</div>																
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">Direct Visit</span>
																		</label>
																	</div>																
																</li>
															</ul>
														</div>
													</div>												
													<div className="filter-set-content">
														<div className="filter-set-content-head">
															<a href="#" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">Visit Type<i className="fa-solid fa-chevron-right"></i></a>
														</div>
														<div className="filter-set-contents accordion-collapse collapse show" id="collapseThree" data-bs-parent="#accordionExample">
															<ul>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" defaultChecked />
																			<span className="checkmarks"></span>
																			<span className="check-title">All Visit</span>
																		</label>
																	</div>
																	
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">General</span>
																		</label>
																	</div>
																	
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">Consultation</span>
																		</label>
																	</div>
																	
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">Follow-up</span>
																		</label>
																	</div>
																	
																</li>
																<li>
																	<div className="filter-checks">
																		<label className="checkboxs">
																			<input type="checkbox" />
																			<span className="checkmarks"></span>
																			<span className="check-title">Direct Visit</span>
																		</label>
																	</div>
																	
																</li>
															</ul>
														</div>
													</div>
												</div>
												
												<div className="filter-reset-btns">
													<a href="/appointments" className="btn btn-light">Reset</a>
													<a href="/appointments" className="btn btn-primary">Filter Now</a>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>

							<div className="tab-content appointment-tab-content">
								<div className="tab-pane fade show active" id="pills-upcoming" role="tabpanel" aria-labelledby="pills-upcoming-tab">
									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-01.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0001</p>
														<h6><a href="/doctor-upcoming-appointment">Adrian</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>11 Nov 2024 10.45 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>adran@example.com</li>
													<li><i className="isax isax-call5"></i>+1 504 368 6874</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-02.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0002</p>
														<h6><a href="/doctor-upcoming-appointment">Kelly</a><span className="badge new-tag">New</span></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>05 Nov 2024 11.50 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Audio Call</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>kelly@example.com</li>
													<li><i className="isax isax-call5"></i> +1 832 891 8403</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-03.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0003</p>
														<h6><a href="/doctor-upcoming-appointment">Samuel</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>27 Oct 2024 09.30 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>samuel@example.com</li>
													<li><i className="isax isax-call5"></i>  +1 749 104 6291</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-04.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0004</p>
														<h6><a href="/doctor-upcoming-appointment">Catherine</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>18 Oct 2024 12.20 PM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Direct Visit</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>catherine@example.com</li>
													<li><i className="isax isax-call5"></i>+1 584 920 7183</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-05.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0005</p>
														<h6><a href="/doctor-upcoming-appointment">Robert</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>10 Oct 2024 11.30 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>robert@example.com</li>
													<li><i className="isax isax-call5"></i> +1 059 327 6729</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-06.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0006</p>
														<h6><a href="/doctor-upcoming-appointment">Anderea</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>26 Sep 2024 10.20 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>anderea@example.com</li>
													<li><i className="isax isax-call5"></i>  +1 278 402 7103</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-07.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0007</p>
														<h6><a href="/doctor-upcoming-appointment">Peter</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>14 Sep 2024 08.10 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>peter@example.com</li>
													<li><i className="isax isax-call5"></i> +1 638 278 0249</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-upcoming-appointment">
														<img src="/assets/img/doctors-dashboard/profile-08.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0008</p>
														<h6><a href="/doctor-upcoming-appointment">Emily</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>03 Sep 2024 06.00 PM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="mail-info-patient">
												<ul>
													<li><i className="isax isax-sms5"></i>emily@example.com</li>
													<li><i className="isax isax-call5"></i>  +1 261 039 1873</li>
												</ul>
											</li>
											<li className="appointment-action">
												<ul>
													<li>
														<a href="/doctor-upcoming-appointment"><i className="isax isax-eye4"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-messages-25"></i></a>
													</li>
													<li>
														<a href="#"><i className="isax isax-close-circle5"></i></a>
													</li>
												</ul>
											</li>
											<li className="appointment-start">
												<a href="/doctor-appointment-start" className="start-link">Start Now</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Pagination */}
									<div className="pagination dashboard-pagination">
										<ul>
											<li>
												<a href="#" className="page-link"><i className="fa-solid fa-chevron-left"></i></a>
											</li>
											<li>
												<a href="#" className="page-link">1</a>
											</li>
											<li>
												<a href="#" className="page-link active">2</a>
											</li>
											<li>
												<a href="#" className="page-link">3</a>
											</li>
											<li>
												<a href="#" className="page-link">4</a>
											</li>
											<li>
												<a href="#" className="page-link">...</a>
											</li>
											<li>
												<a href="#" className="page-link"><i className="fa-solid fa-chevron-right"></i></a>
											</li>
										</ul>
									</div>
									{/* /Pagination */}

								</div>
								<div className="tab-pane fade" id="pills-cancel" role="tabpanel" aria-labelledby="pills-cancel-tab">
									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-01.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0001</p>
														<h6><a href="/doctor-cancelled-appointment">Adrian</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>11 Nov 2024 10.45 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-02.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0002</p>
														<h6><a href="/doctor-cancelled-appointment">Kelly</a><span className="badge new-tag">New</span></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>05 Nov 2024 11.50 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Audio Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-03.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0003</p>
														<h6><a href="/doctor-cancelled-appointment">Samuel</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>27 Oct 2024 09.30 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-04.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0004</p>
														<h6><a href="/doctor-cancelled-appointment">Catherine</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>18 Oct 2024 12.20 PM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Direct Visit</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-05.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0005</p>
														<h6><a href="/doctor-cancelled-appointment">Robert</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>10 Oct 2024 11.30 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-06.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0006</p>
														<h6><a href="/doctor-cancelled-appointment">Anderea</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>26 Sep 2024 10.20 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-07.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0007</p>
														<h6><a href="/doctor-cancelled-appointment">Peter</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>14 Sep 2024 08.10 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-cancelled-appointment">
														<img src="/assets/img/doctors-dashboard/profile-08.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0008</p>
														<h6><a href="/doctor-cancelled-appointment">Emily</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>03 Sep 2024 06.00 PM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-cancelled-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Pagination */}
									<div className="pagination dashboard-pagination">
										<ul>
											<li>
												<a href="#" className="page-link"><i className="fa-solid fa-chevron-left"></i></a>
											</li>
											<li>
												<a href="#" className="page-link">1</a>
											</li>
											<li>
												<a href="#" className="page-link active">2</a>
											</li>
											<li>
												<a href="#" className="page-link">3</a>
											</li>
											<li>
												<a href="#" className="page-link">4</a>
											</li>
											<li>
												<a href="#" className="page-link">...</a>
											</li>
											<li>
												<a href="#" className="page-link"><i className="fa-solid fa-chevron-right"></i></a>
											</li>
										</ul>
									</div>
									{/* /Pagination */}
								</div>
								<div className="tab-pane fade" id="pills-complete" role="tabpanel" aria-labelledby="pills-complete-tab">
									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-01.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0001</p>
														<h6><a href="/doctor-completed-appointment">Adrian</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>11 Nov 2024 10.45 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-02.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0002</p>
														<h6><a href="/doctor-completed-appointment">Kelly</a><span className="badge new-tag">New</span></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>05 Nov 2024 11.50 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Audio Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-03.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0003</p>
														<h6><a href="/doctor-completed-appointment">Samuel</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>27 Oct 2024 09.30 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-04.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0004</p>
														<h6><a href="/doctor-completed-appointment">Catherine</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>18 Oct 2024 12.20 PM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Direct Visit</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-05.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0005</p>
														<h6><a href="/doctor-completed-appointment">Robert</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>10 Oct 2024 11.30 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-06.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0006</p>
														<h6><a href="/doctor-completed-appointment">Anderea</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>26 Sep 2024 10.20 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-07.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0007</p>
														<h6><a href="/doctor-completed-appointment">Peter</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>14 Sep 2024 08.10 AM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Chat</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Appointment List */}
									<div className="appointment-wrap">
										<ul>
											<li>
												<div className="patinet-information">
													<a href="/doctor-completed-appointment">
														<img src="/assets/img/doctors-dashboard/profile-08.jpg" alt="User Image" />
													</a>
													<div className="patient-info">
														<p>#Apt0008</p>
														<h6><a href="/doctor-completed-appointment">Emily</a></h6>
													</div>
												</div>
											</li>
											<li className="appointment-info">
												<p><i className="isax isax-clock5"></i>03 Sep 2024 06.00 PM</p>
												<ul className="d-flex apponitment-types">
													<li>General Visit</li>
													<li>Video Call</li>
												</ul>
												
											</li>
											<li className="appointment-detail-btn">
												<a href="/doctor-completed-appointment" className="start-link">View Details</a>
											</li>
										</ul>
									</div>
									{/* /Appointment List */}

									{/* Pagination */}
									<div className="pagination dashboard-pagination">
										<ul>
											<li>
												<a href="#" className="page-link"><i className="fa-solid fa-chevron-left"></i></a>
											</li>
											<li>
												<a href="#" className="page-link">1</a>
											</li>
											<li>
												<a href="#" className="page-link active">2</a>
											</li>
											<li>
												<a href="#" className="page-link">3</a>
											</li>
											<li>
												<a href="#" className="page-link">4</a>
											</li>
											<li>
												<a href="#" className="page-link">...</a>
											</li>
											<li>
												<a href="#" className="page-link"><i className="fa-solid fa-chevron-right"></i></a>
											</li>
										</ul>
									</div>
									{/* /Pagination */}
								</div>
							</div>
						</div>
					</div>

				</div>

			</div>		
			{/* /Page Content */}

		<Script src="/assets/js/moment.min.js" strategy="afterInteractive" async={false} />
		<Script src="/assets/plugins/daterangepicker/daterangepicker.js" strategy="afterInteractive" async={false} />
		<Script src="/assets/plugins/theia-sticky-sidebar/ResizeSensor.js" strategy="afterInteractive" async={false} />
		<Script src="/assets/plugins/theia-sticky-sidebar/theia-sticky-sidebar.js" strategy="afterInteractive" async={false} />
    </>
  );
}

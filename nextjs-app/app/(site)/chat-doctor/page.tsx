import Script from "next/script";

export default function ChatDoctor() {
  return (
    <>
      <link rel="stylesheet" href="/assets/plugins/swiper/swiper.min.css" />

			<div className="page-wrapper chat-page-wrapper">
				<div className="container">

					<div className="content doctor-content">
						<div className="chat-sec">

							{/* sidebar group */}
							<div className="sidebar-group left-sidebar chat_sidebar">

								{/* Chats sidebar */}
								<div id="chats" className="left-sidebar-wrap sidebar active slimscroll">
				
									<div className="slimscroll-active-sidebar">
				
									   {/* Left Chat Title */}
									   <div className="left-chat-title all-chats">
											<div className="setting-title-head">
												<h4> All Chats</h4>
											</div>
											<div className="add-section">
												{/* Chat Search */}
												<form>
													<div className="user-chat-search">
														<span className="form-control-feedback"><i className="fa-solid fa-magnifying-glass"></i></span>
														<input type="text" name="chat-search" placeholder="Search" className="form-control" />
													</div>
												</form>
												{/* /Chat Search */}
											</div>
									   </div>
									   {/* /Left Chat Title */}
				
										{/* Top Online Contacts */}
										<div className="top-online-contacts">
											<div className="fav-title">
												<h6>Online Now</h6>
												<a href="javascript:void(0);">View All</a>
											</div>
											<div className="swiper-container">
												<div className="swiper-wrapper">
													<div className="swiper-slide">
														<div className="top-contacts-box">
															<div className="profile-img online">
																<img src="/assets/img/doctors-dashboard/profile-01.jpg" alt="Img" />
															</div>
														</div>
													</div>
													<div className="swiper-slide">
														<div className="top-contacts-box">
															<div className="profile-img online">
																<img src="/assets/img/doctors-dashboard/profile-04.jpg" alt="Img" />
															</div>
														</div>
													</div>
													<div className="swiper-slide">
														<div className="top-contacts-box">
															<div className="profile-img online">
																<img src="/assets/img/doctors-dashboard/profile-03.jpg" alt="Img" />
															</div>
														</div>
													</div>
													<div className="swiper-slide">
														<div className="top-contacts-box">
															<div className="profile-img online">
																<img src="/assets/img/doctors-dashboard/profile-08.jpg" alt="Img" />
															</div>
														</div>
													</div>
													<div className="swiper-slide">
														<div className="top-contacts-box">
															<div className="profile-img online">
																<img src="/assets/img/doctors-dashboard/profile-06.jpg" alt="Img" />
															</div>
														</div>
													</div>
													<div className="swiper-slide">
														<div className="top-contacts-box">
															<div className="profile-img online">
																<img src="/assets/img/doctors-dashboard/profile-07.jpg" alt="Img" />
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										{/* /Top Online Contacts */}
				
										<div className="sidebar-body chat-body" id="chatsidebar">
										   
											{/* Left Chat Title */}
											<div className="d-flex justify-content-between align-items-center ps-0 pe-0">
												<div className="fav-title pin-chat">
													<h6>Pinned Chat</h6>
												</div>
											</div>
											{/* /Left Chat Title */}
				
											<ul className="user-list">
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div className="avatar avatar-online">
															<img src="/assets/img/doctors-dashboard/profile-01.jpg" alt="image" />
														</div>
														<div className="users-list-body">
															<div>
																<h5>Adrian Marshall</h5>
																<p>Have you called them?</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">Just Now</small>
																<div className="chat-pin">
																	<i className="fa-solid fa-thumbtack me-2"></i>
																	<i className="fa-solid fa-check-double green-check"></i>
																</div>
															</div>    
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
															<div className="avatar ">
																<img src="/assets/img/doctors-dashboard/doctor-profile-img.jpg" alt="image" />
															</div>
														<div className="users-list-body">
															<div>
																<h5>Dr Joseph Boyd</h5>
																<p><i className="fa-solid fa-video me-1"></i>Video</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">Yesterday</small>
																<div className="chat-pin">
																	<i className="fa-solid fa-thumbtack"></i>
																</div>
															</div>
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div className="avatar avatar-online">
															<img src="/assets/img/doctors-dashboard/profile-04.jpg" alt="image" />
														</div>
														<div className="users-list-body">
															<div>
																<h5>Catherine Gracey</h5>
																<p><i className="fa-solid fa-file-lines me-1"></i>Prescription.doc</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">10:20 PM</small>
																<div className="chat-pin">
																	<i className="fa-solid fa-thumbtack me-2"></i>
																	<i className="fa-solid fa-check-double green-check"></i>
																</div>
															</div>    
														</div>
													</a>
												</li>
											</ul>
											{/* Left Chat Title */}
											<div className="d-flex justify-content-between align-items-center ps-0 pe-0">
												<div className="fav-title pin-chat">
													<h6>Recent Chat</h6>
												</div>
											</div>
											{/* /Left Chat Title */}
											<ul className="user-list">
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div className="avatar avatar-online">
															<img src="/assets/img/doctors-dashboard/profile-02.jpg" alt="image" />
														</div>
														<div className="users-list-body">
															<div>
																<h5>Kelly Stevens</h5>
																<p>Have you called them?</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">Just Now</small>
																<div className="new-message-count">2</div>
															</div>    
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div>
															<div className="avatar avatar-online">
																<img src="/assets/img/doctors-dashboard/profile-05.jpg" alt="image" />
															</div>
														</div>
														<div className="users-list-body">
															<div>
																<h5>Robert Miller</h5>
																<p><i className="fa-solid fa-video me-1"></i>Video</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">Yesterday</small>
																<div className="chat-pin">
																	<i className="fa-solid fa-check"></i>
																</div>
															</div>
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div className="avatar">
															<img src="/assets/img/doctors-dashboard/profile-08.jpg" alt="image" />
														</div>
														<div className="users-list-body">
															<div>
																<h5>Emily Musick</h5>
																<p><i className="fa-solid fa-file-lines me-1"></i>Project Tools.doc</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">10:20 PM</small>
																
															</div>    
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div>
															<div className="avatar avatar-online">
																<img src="/assets/img/doctors-dashboard/profile-03.jpg" alt="image" />
															</div>
														</div>
														<div className="users-list-body">
															<div>
																<h5>Samuel James</h5>
																<p><i className="fa-solid fa-microphone me-1"></i>Audio</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">12:30 PM</small>
																<div className="chat-pin">
																	<i className="fa-solid fa-check-double green-check"></i>
																</div>
															</div>
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div>
															<div className="avatar ">
																<img src="/assets/img/doctors-dashboard/profile-02.jpg" alt="image" />
															</div>
														</div>
														<div className="users-list-body">
															<div>
																<h5>Dr Shanta Neill</h5>
																<p className="missed-call-col"><i className="fa-solid fa-phone-flip me-1"></i>Missed Call</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">Yesterday</small>
																<div className="chat-pin">
																	<i className="bx bx-microphone-off"></i>
																</div>
															</div>
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div>
															<div className="avatar avatar-online">
																<img src="/assets/img/doctors-dashboard/profile-07.jpg" alt="image" />
															</div>
														</div>
														<div className="users-list-body">
															<div>
																<h5>Peter Anderson</h5>
																<p>Have you called them?</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">23/03/24</small>
																<div className="chat-pin">
																	<i className="fa-solid fa-check"></i>
																</div>
															</div>
														</div>
													</a>
												</li>
												<li className="user-list-item">
													<a href="javascript:void(0);" >
														<div>
															<div className="avatar">
																<img src="/assets/img/doctors-dashboard/profile-06.jpg" alt="image" />
															</div>
														</div>
														<div className="users-list-body">
															<div>
																<h5>Anderea Kearns</h5>
																<p><i className="fa-solid fa-image me-1"></i>Photo</p>
															</div>
															<div className="last-chat-time">
																<small className="text-muted">20/03/24</small>
																<div className="chat-pin">
																	<i className="fa-solid fa-check-double"></i>
																</div>
															</div>
														</div>
													</a>
												</li>
											</ul>
										</div>
				
									</div>
				
								</div>
								{/* / Chats sidebar */}
							</div>
							{/* /Sidebar group */}

							{/* Chat */}
							<div className="chat chat-messages" id="middle">
								<div className="slimscroll">
									<div className="chat-inner-header">
										<div className="chat-header">
											<div className="user-details">
												<div className="d-lg-none">
													<ul className="list-inline mt-2 me-2">
														<li className="list-inline-item">
															<a className="text-muted px-0 left_sides" href="#" data-chat="open">
																<i className="fas fa-arrow-left"></i>
															</a>
														</li>
													</ul>
												</div>
												<figure className="avatar avatar-online">
													<img src="/assets/img/doctors-dashboard/profile-06.jpg" alt="image" />
												</figure>
												<div className="mt-1">
													<h5>Anderea Kearns</h5>
													<small className="last-seen">
														Online
													</small>
												</div>
											</div>
											<div className="chat-options ">
												<ul className="list-inline">
													<li className="list-inline-item" >
														<a href="javascript:void(0)" className="btn btn-outline-light chat-search-btn" data-bs-toggle="tooltip" data-bs-placement="bottom" title="Search">
															<i className="fa-solid fa-magnifying-glass"></i>
														</a>
													</li>
													<li className="list-inline-item">
														<a className="btn btn-outline-light no-bg" href="#" data-bs-toggle="dropdown">
															<i className="fa-solid fa-ellipsis-vertical"></i>
														</a>
														<div className="dropdown-menu dropdown-menu-end" >
															<a href="#" className="dropdown-item "><span><i className="bx bx-x" ></i></span>Close Chat </a>
															<a href="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#mute-notification"><span><i className="bx bx-volume-mute"></i></span>Mute Notification</a>
															<a href="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#disappearing-messages"><span><i className="bx bx-time-five"></i></span>Disappearing Message</a>
															<a href="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#clear-chat"><span><i className="bx bx-brush-alt"></i></span>Clear Message</a>
															<a href="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#change-chat"><span><i className="bx bx-trash-alt"></i></span>Delete Chat</a>
															<a href="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#report-user"><span><i className="bx bx-dislike"></i></span>Report</a>
															<a href="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#block-user"><span><i className="bx bx-block"></i></span>Block</a>
														</div>
													</li>
												</ul>
											</div>
											{/* Chat Search */}
											<div className="chat-search">
												<form>
													<span className="form-control-feedback"><i className="fa-solid fa-magnifying-glass"></i></span>
													<input type="text" name="chat-search" placeholder="Search Chats" className="form-control" />
													<div className="close-btn-chat"><i className="fa fa-close"></i></div>
												</form>
											</div>
											{/* /Chat Search */}
										</div>
									</div>
									<div className="chat-body">
										<div className="messages">
											<div className="chats">
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/profile-06.jpg" className="dreams_chat" alt="image" />
												</div>
												<div className="chat-content">
													<div className="chat-profile-name">
														<h6>Andrea Kearns<span>8:16 PM</span></h6>
														<div className="chat-action-btns ms-3">
															<div className="chat-action-col">
																<a className="#" href="#" data-bs-toggle="dropdown">
																	<i className="fa-solid fa-ellipsis"></i>
																</a>
																<div className="dropdown-menu chat-drop-menu dropdown-menu-end" >
																	<a href="#" className="dropdown-item message-info-left">Message Info </a>
																	<a href="#" className="dropdown-item">Reply</a>
																	<a href="#" className="dropdown-item" >React</a>
																	<a href="#" className="dropdown-item">Forward</a>
																	<a href="#" className="dropdown-item">Delete</a>
																</div>
															</div>
														</div>
													</div>
													<div className="message-content">
														<a href="javascript:void(0);">Hello Doctor, </a> could you tell a diet plan that suits for me?
														<div className="emoj-group">
															<ul>
																<li className="emoj-action"><a href="javascript:void(0);"  ><i className="fa-regular fa-face-smile"></i></a>
																	<div className="emoj-group-list">
																		<ul>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-01.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-02.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-03.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-04.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-05.svg"  alt="Icon" /></a></li>
																			<li className="add-emoj"><a href="javascript:void(0);" ><i className="bx bx-plus"></i></a></li>
																		</ul>
																	</div>
																</li>
																<li><a href="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="fa-solid fa-share"></i></a></li>
															</ul>
														</div>
													</div>
												</div>
											</div>
											<div className="chat-line">
												<span className="chat-date">Today, March 25</span>
											</div>
											<div className="chats chats-right">
												<div className="chat-content">
													<div className="chat-profile-name text-end justify-content-end">
														<h6>Edalin Hendry<span>9:45 AM <i className="fa-solid fa-check-double green-check"></i></span></h6>
														<div className="chat-action-btns ms-3">
															<div className="chat-action-col">
																<a className="#" href="#" data-bs-toggle="dropdown">
																	<i className="fa-solid fa-ellipsis"></i>
																</a>
																<div className="dropdown-menu chat-drop-menu dropdown-menu-end" >
																	<a href="#" className="dropdown-item message-info-left">Message Info </a>
																	<a href="#" className="dropdown-item">Reply</a>
																	<a href="#" className="dropdown-item" >React</a>
																	<a href="#" className="dropdown-item">Forward</a>
																	<a href="#" className="dropdown-item">Delete</a>
																</div>
															</div>
														</div>
													</div>
													<div className="message-content ">
														<div className="emoj-group rig-emoji-group">
															<ul>
																<li className="emoj-action"><a href="javascript:void(0);"  ><i className="fa-regular fa-face-smile"></i></a>
																	<div className="emoj-group-list">
																		<ul>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-01.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-02.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-03.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-04.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-05.svg"  alt="Icon" /></a></li>
																			<li className="add-emoj"><a href="javascript:void(0);" ><i className="bx bx-plus"></i></a></li>
																		</ul>
																	</div>
																</li>
																<li><a href="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="fa-solid fa-share"></i></a></li>
															</ul>
														</div>
														<div className="chat-voice-group">
															<ul>
																<li><a href="javascript:void(0);"><span><img src="/assets/img/icons/play-01.svg" alt="image" /></span></a></li>
																<li><img src="/assets/img/icons/voice.svg" alt="image" /></li>
																<li>0:05</li>
															</ul>
														</div>
													</div>
												</div>
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/doctor-profile-img.jpg" className="dreams_chat" alt="image" />
												</div>
											</div>
											<div className="chats">
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/profile-06.jpg" className="dreams_chat" alt="image" />
												</div>
												<div className="chat-content">
													<div className="chat-profile-name">
														<h6>Andrea Kearns<span>9:47 AM</span><span className="check-star"><i className="bx bxs-star"></i></span></h6>
														<div className="chat-action-btns ms-2">
															<div className="chat-action-col">
																<a className="#" href="#" data-bs-toggle="dropdown">
																	<i className="fa-solid fa-ellipsis"></i>
																</a>
																<div className="dropdown-menu chat-drop-menu dropdown-menu-end" >
																	<a href="#" className="dropdown-item message-info-left">Message Info </a>
																	<a href="#" className="dropdown-item">Reply</a>
																	<a href="#" className="dropdown-item" >React</a>
																	<a href="#" className="dropdown-item">Forward</a>
																	<a href="#" className="dropdown-item">Delete</a>
																</div>
															</div>
														</div>
													</div>
													<div className="message-content award-link chat-award-link">
														<a href="javascript:void(0);" className="mb-1">https://www.youtube.com/watch?v=GCmL3mS0Psk</a>
														<img src="/assets/img/sending-img.jpg" alt="img" />
														<div className="emoj-group">
															<ul>
																<li className="emoj-action"><a href="javascript:void(0);"  ><i className="fa-regular fa-face-smile"></i></a>
																	<div className="emoj-group-list">
																		<ul>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-01.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-02.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-03.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-04.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-05.svg"  alt="Icon" /></a></li>
																			<li className="add-emoj"><a href="javascript:void(0);" ><i className="bx bx-plus"></i></a></li>
																		</ul>
																	</div>
																</li>
																<li><a href="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="fa-solid fa-share"></i></a></li>
															</ul>
														</div>
													</div>
												</div>
											</div>
											<div className="chats chats-right">
												<div className="chat-content">
													<div className="chat-profile-name text-end justify-content-end">
														<h6>Edalin Hendry<span>9:50 AM <i className="fa-solid fa-check-double green-check"></i></span></h6>
														<div className="chat-action-btns ms-3">
															<div className="chat-action-col">
																<a className="#" href="#" data-bs-toggle="dropdown">
																	<i className="fa-solid fa-ellipsis"></i>
																</a>
																<div className="dropdown-menu chat-drop-menu dropdown-menu-end" >
																	<a href="#" className="dropdown-item message-info-left">Message Info </a>
																	<a href="#" className="dropdown-item">Reply</a>
																	<a href="#" className="dropdown-item" >React</a>
																	<a href="#" className="dropdown-item">Forward</a>
																	<a href="#" className="dropdown-item">Delete</a>
																</div>
															</div>
														</div>
													</div>
													<div className="message-content fancy-msg-box">
														<div className="emoj-group wrap-emoji-group ">
															<ul>
																<li className="emoj-action"><a href="javascript:void(0);"  ><i className="fa-regular fa-face-smile"></i></a>
																	<div className="emoj-group-list">
																		<ul>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-01.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-02.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-03.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-04.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-05.svg"  alt="Icon" /></a></li>
																			<li className="add-emoj"><a href="javascript:void(0);" ><i className="bx bx-plus"></i></a></li>
																		</ul>
																	</div>
																</li>
																<li><a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="fa-solid fa-share"></i></a></li>
															</ul>
														</div>
														<div className="download-col">
															<ul className="nav mb-0">
																<li>
																	<div className="image-download-col">
																		<a href="/assets/img/media/media-02.jpg" data-fancybox="gallery" className="fancybox">
																			<img src="/assets/img/media/media-02.jpg" alt="Img" />
																		</a>
																		
																	</div>
																</li>
																<li>
																	<div className="image-download-col ">
																		<a href="/assets/img/media/media-03.jpg" data-fancybox="gallery" className="fancybox">
																			<img src="/assets/img/media/media-03.jpg" alt="Img" />
																		</a>
																	</div>
																</li>
																<li>
																	<div className="image-download-col image-not-download">
																		<a href="/assets/img/media/media-01.jpg" data-fancybox="gallery" className="fancybox">
																			<img src="/assets/img/media/media-01.jpg" alt="Img" />
																			<span>10+</span>
																		</a>
																	</div>
																</li>
															</ul>
														</div>
													</div>
												</div>
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/doctor-profile-img.jpg" className="dreams_chat" alt="image" />
												</div>
											</div>
				
											<div className="chats">
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/profile-06.jpg" className="dreams_chat" alt="image" />
												</div>
												<div className="chat-content">
													<div className="chat-profile-name">
														<h6>Andrea Kearns<span>8:16 PM</span></h6>
														<div className="chat-action-btns ms-3">
															<div className="chat-action-col">
																<a className="#" href="#" data-bs-toggle="dropdown">
																	<i className="fa-solid fa-ellipsis"></i>
																</a>
																<div className="dropdown-menu chat-drop-menu dropdown-menu-end" >
																	<a href="#" className="dropdown-item message-info-left">Message Info </a>
																	<a href="#" className="dropdown-item">Reply</a>
																	<a href="#" className="dropdown-item" >React</a>
																	<a href="#" className="dropdown-item">Forward</a>
																	<a href="#" className="dropdown-item">Delete</a>
																</div>
															</div>
														</div>
													</div>
													<div className="message-content review-files">
														<div className="file-download d-flex align-items-center mb-0">
															<div className="file-type d-flex align-items-center justify-content-center me-2">
																<i className="fa-solid fa-location-dot"></i>
															</div>
															<div className="file-details">
																<span className="file-name">My Location</span>
																<ul>
																	<li><a href="javascript:void(0);">Download</a></li>
																</ul>
															</div>
														</div>
														<div className="emoj-group">
															<ul>
																<li className="emoj-action"><a href="javascript:void(0);"  ><i className="fa-regular fa-face-smile"></i></a>
																	<div className="emoj-group-list">
																		<ul>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-01.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-02.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-03.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-04.svg"  alt="Icon" /></a></li>
																			<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-05.svg"  alt="Icon" /></a></li>
																			<li className="add-emoj"><a href="javascript:void(0);" ><i className="bx bx-plus"></i></a></li>
																		</ul>
																	</div>
																</li>
																<li><a href="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="fa-solid fa-share"></i></a></li>
															</ul>
														</div>
													</div>
													<div className="like-chat-grp">
														<ul>
															<li className="like-chat"><a href="javascript:void(0);">2<img src="/assets/img/icons/like.svg"  alt="Icon" /></a></li>
															<li className="comment-chat"><a href="javascript:void(0);">2<img src="/assets/img/icons/heart.svg"  alt="Icon" /></a></li>
														</ul>
													</div>
												</div>
											</div>
											<div className="chats">
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/profile-06.jpg" className="dreams_chat" alt="image" />
												</div>
												<div className="chat-content">
													<div className="chat-profile-name">
														<h6>Andrea Kearns<span>8:16 PM</span></h6>
														<div className="chat-action-btns ms-3">
															<div className="chat-action-col">
																<a className="#" href="#" data-bs-toggle="dropdown">
																	<i className="fa-solid fa-ellipsis"></i>
																</a>
																<div className="dropdown-menu chat-drop-menu dropdown-menu-end" >
																	<a href="#" className="dropdown-item message-info-left">Message Info </a>
																	<a href="#" className="dropdown-item">Reply</a>
																	<a href="#" className="dropdown-item" >React</a>
																	<a href="#" className="dropdown-item">Forward</a>
																	<a href="#" className="dropdown-item">Delete</a>
																</div>
															</div>
														</div>
													</div>
													<div className="message-content">
														Thank you for your support
															<div className="emoj-group">
																<ul>
																	<li className="emoj-action"><a href="javascript:void(0);"  ><i className="fa-regular fa-face-smile"></i></a>
																		<div className="emoj-group-list">
																			<ul>
																				<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-01.svg"  alt="Icon" /></a></li>
																				<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-02.svg"  alt="Icon" /></a></li>
																				<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-03.svg"  alt="Icon" /></a></li>
																				<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-04.svg"  alt="Icon" /></a></li>
																				<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-05.svg"  alt="Icon" /></a></li>
																				<li className="add-emoj"><a href="javascript:void(0);" ><i className="bx bx-plus"></i></a></li>
																			</ul>
																		</div>
																	</li>
																	<li><a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="fa-solid fa-share"></i></a></li>
																</ul>
															</div>
													</div>                                    
												</div>
											</div>			
											<div className="chats">
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/profile-06.jpg" className="dreams_chat" alt="image" />
												</div>
												<div className="chat-content chat-cont-type">
													<div className="chat-profile-name chat-type-wrapper">
														<p>Andrea Kearns Typing...</p>
													</div>
												</div>
											</div>
				
											<div className="chats forward-chat-msg">
												<div className="chat-avatar">
													<img src="/assets/img/doctors-dashboard/profile-06.jpg" className="dreams_chat" alt="image" />
												</div>
												<div className="chat-content">
													<div className="chat-profile-name">
														<h6>Andrea Kearns<span>8:16 PM</span></h6>
														<div className="chat-action-btns ms-3">
															<div className="chat-action-col">
																<a className="#" href="#" data-bs-toggle="dropdown">
																	<i className="fa-solid fa-ellipsis"></i>
																</a>
																<div className="dropdown-menu chat-drop-menu dropdown-menu-end" >
																	<a href="#" className="dropdown-item message-info-left">Message Info </a>
																	<a href="#" className="dropdown-item">Reply</a>
																	<a href="#" className="dropdown-item" >React</a>
																	<a href="#" className="dropdown-item">Forward</a>
																	<a href="#" className="dropdown-item">Delete</a>
																</div>
															</div>
														</div>
													</div>
													<div className="message-content">
														Thank you for your support
													</div>
												</div>
											</div>                           
										
										</div>
									</div>
								</div>
								<div className="chat-footer">
									<form>
										<div className="smile-foot">
											<div className="chat-action-btns">
												<div className="chat-action-col">
													<a className="action-circle" href="#" data-bs-toggle="dropdown">
														<i className="fa-solid fa-ellipsis-vertical"></i>
													</a>
													<div className="dropdown-menu dropdown-menu-end" >
														<a href="#" className="dropdown-item "><span><i className="fa-solid fa-file-lines"></i></span>Document</a>
														<a href="#" className="dropdown-item"><span><i className="fa-solid fa-camera"></i></span>Camera</a>
														<a href="#" className="dropdown-item"><span><i className="fa-solid fa-image"></i></span>Gallery</a>
														<a href="#" className="dropdown-item" ><span><i className="fa-solid fa-volume-high"></i></span>Audio</a>
														<a href="#" className="dropdown-item"><span><i className="fa-solid fa-location-dot"></i></span>Location</a>
														<a href="#" className="dropdown-item" ><span><i className="fa-solid fa-user"></i></span>Contact</a>
													</div>
												</div>
											</div>
										</div>
										<div className="smile-foot emoj-action-foot">
											<a href="#" className="action-circle"><i className="fa-regular fa-face-smile"></i></a>
												<div className="emoj-group-list-foot down-emoji-circle">
													<ul>
														<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-01.svg"  alt="Icon" /></a></li>
														<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-02.svg"  alt="Icon" /></a></li>
														<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-03.svg"  alt="Icon" /></a></li>
														<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-04.svg"  alt="Icon" /></a></li>
														<li><a href="javascript:void(0);" ><img src="/assets/img/icons/emoj-icon-05.svg"  alt="Icon" /></a></li>
														<li className="add-emoj"><a href="javascript:void(0);" ><i className="fa-solid fa-plus"></i></a></li>
													</ul>
												</div>
										</div>
										<div className="smile-foot">
											<a href="#"  className="action-circle"><i className="fa-solid fa-microphone"></i></a>
										</div>
										<input type="text" className="form-control chat_form" placeholder="Type your message here..." />
										<div className="form-buttons">
											<button className="btn send-btn" type="submit">
												<i className="fa-solid fa-paper-plane"></i>
											</button>
										</div>
									</form>
								</div>
							</div>
							{/* /Chat */}


						</div>
					</div>
				</div>
			</div>
		   
		{/* /Main Wrapper */}
		
		{/* Voice Call Modal */}
		<div className="modal fade call-modal" id="voice_call">
			<div className="modal-dialog modal-dialog-centered" role="document">
				<div className="modal-content">
					<div className="modal-body">
					
						{/* Outgoing Call */}
						<div className="call-box incoming-box">
							<div className="call-wrapper">
								<div className="call-inner">
									<div className="call-user">
										<img alt="User Image" src="/assets/img/patients/patient.jpg" className="call-avatar" />
										<h4>Richard Wilson</h4>
										<span>Connecting...</span>
									</div>							
									<div className="call-items">
										<a href="javascript:void(0);" className="btn call-item call-end" data-bs-dismiss="modal" aria-label="Close"><i className="material-icons">call_end</i></a>
										<a href="/voice-call" className="btn call-item call-start"><i className="material-icons">call</i></a>
									</div>
								</div>
							</div>
						</div>
						{/* Outgoing Call */}

					</div>
				</div>
			</div>
		</div>
		{/* /Voice Call Modal */}
		
		{/* Video Call Modal */}
		<div className="modal fade call-modal" id="video_call">
			<div className="modal-dialog modal-dialog-centered" role="document">
				<div className="modal-content">
					<div className="modal-body">
					
						{/* Incoming Call */}
						<div className="call-box incoming-box">
							<div className="call-wrapper">
								<div className="call-inner">
									<div className="call-user">
										<img className="call-avatar" src="/assets/img/patients/patient.jpg" alt="User Image" />
										<h4>Richard Wilson</h4>
										<span>Calling ...</span>
									</div>							
									<div className="call-items">
										<a href="javascript:void(0);" className="btn call-item call-end" data-bs-dismiss="modal" aria-label="Close"><i className="material-icons">call_end</i></a>
										<a href="/video-call" className="btn call-item call-start"><i className="material-icons">videocam</i></a>
									</div>
								</div>
							</div>
						</div>
						{/* /Incoming Call */}
						
					</div>
				</div>
			</div>
		</div>

      <Script src="/assets/plugins/swiper/swiper.min.js" strategy="afterInteractive" async={false} />
    </>
  );
}

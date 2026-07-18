import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

const Home = () => {

  useEffect(() => {
    const timer = setTimeout(() => {
        if (window.initAnimations) {
            window.initAnimations();
        }
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="cursor"></div>
      <div className="cursor2"></div>
      <div className="bg"></div>
      
      {/* Preloader */}
      <div id="preloader" data-scroll-index="0"></div>
      
      {/* Progress scroll totop */}
      <div className="progress-wrap cursor-pointer">
          <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
              <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
          </svg>
      </div>

      {/* Slider Grid Background */}
      <div className="slider-grid-bg">
          <div style={{backgroundImage: "url('img/projects/project-D04/evening-front-view-house.jpg')"}} className="grid-img grid-img-active"></div>
          <div style={{backgroundImage: "url('img/projects/project-A02/Morning-twin-house.jpg')"}} className="grid-img"></div>
          <div style={{backgroundImage: "url('img/projects/project-J07/Smart-bedroom.jpg')"}} className="grid-img"></div>
          <div style={{backgroundImage: "url('img/projects/project-K09/Shopping-mall-with-lense-flare.jpg')"}} className="grid-img"></div>
          <div style={{backgroundImage: "url('img/projects/project-I06/Unique-roof-design.jpg')"}} className="grid-img"></div>
          <div style={{backgroundImage: "url('img/projects/project-R013/Wide-view-evening-house.jpg')"}} className="grid-img"></div>
          <div style={{backgroundImage: "url('img/projects/project-S011/Modern-commercial-building.jpg')"}} className="grid-img"></div>
          <div style={{backgroundImage: "url('img/projects/project-K08/Glazed-walking-bridge.jpg')"}} className="grid-img"></div>
          <div style={{backgroundImage: "url('img/projects/project-H05/Living-area-with-volumetric-sunlight.jpg')"}} className="grid-img"></div>

          <div className="content container">
              <div className="row">
                  <div className="col-md-12">
                      <div className="owl-carousel owl-theme">
                          <div className="grid-item"><div className="grid-con grid-con-active"><span className="subtitle-title"><span className="subtitle">Embilipitiya</span><span className="title">3 STOREY BUILDING</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Poland</span><span className="title">Twin house</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Embilipitiya</span><span className="title">2 storey residence</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Malabe</span><span className="title">Shopping mall</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Belihuloya</span><span className="title">Forest cabin</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Ratnapura</span><span className="title">3 STOREY BUILDING</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Habarana</span><span className="title">Lodge with bar</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Sri Jayawardenepura Kotte</span><span className="title">Ape gama</span></span></div></div>
                          <div className="grid-item"><div className="grid-con"><span className="subtitle-title"><span className="subtitle">Ratnapura</span><span className="title">3 STOREY BUILDING</span></span></div></div>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      <div className="content-wrapper">
          <section className="content-lines-wrapper"><div className="content-lines-inner"><div className="content-lines"></div></div></section>
          
          {/* About */}
          <section id="about" className="about section-padding" data-scroll-index="1">
              <div className="container">
                  <div className="row">
                      <div className="mb-30 animate-box col-md-12" data-animate-effect="fadeInUp">
                          <h2 className="section-title">About <span>MODERN HOME DESIGN &amp; GARDENING</span></h2>
                          <div className="hori-line"></div>
                          <p>According to the principles of architecture and according to modern architectural techniques...</p>
                      </div>
                      <div className="col-md-6 animate-box" data-animate-effect="fadeInUp">
                          <div className="about-img">
                              <div className="img"></div><iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.9410631178894!2d80.69738911527499!3d6.654227523474671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x60df286a2ce02ae8!2zNsKwMzknMTUuMiJOIDgwwrA0MSc1OC41IkU!5e0!3m2!1sen!2slk!4v1673282182003!5m2!1sen!2slk" width="100%" height="300" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                              <div className="about-img-2 about-buro">Balangoda Office</div>
                          </div>
                      </div>
                      <div className="col-md-6 animate-box" data-animate-effect="fadeInUp">
                          <div className="about-img">
                              <div className="img"></div><iframe className="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.414664946442!2d79.99168351527507!3d6.840788621290017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xcd8fb48838329319!2zNsKwNTAnMjYuOCJOIDc5wrA1OSczNy45IkU!5e0!3m2!1sen!2slk!4v1673331730771!5m2!1sen!2slk" width="100%" height="300" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                              <div className="about-img-2 about-buro">Homagama Office</div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>

          <div className="hori-line"></div>
          
          {/* Projects */}
          <section id="projects" className="projects section-padding" data-scroll-index="2">
              <div className="container">
                  <div className="row"><div className="col-md-12"><h2 className="section-title">Our <span>Projects</span></h2></div></div>
                  <div className="hori-line"></div>
                  <div className="row">
                      <div className="col-md-12">
                          <div className="owl-carousel owl-theme">
                              {projectsData.slice(0, 3).map(project => (
                                <Link to={`/projects/${project.id}`} key={project.id}>
                                    <div className="item">
                                        <div className="position-re o-hidden"><img src={project.bannerImage} alt={project.title}/></div>
                                        <div className="con">
                                            <h6>{project.location}</h6>
                                            <h5>{project.title}</h5>
                                            <div className="line"></div>
                                            <i className="ti-arrow-right"></i>
                                        </div>
                                    </div>
                                </Link>
                              ))}
                          </div>
                          <br />
                          <div className="butn-light mt-30 mb-30"><Link to="/projects"><span>Explore more</span></Link></div>
                      </div>
                  </div>
              </div>
          </section>

          <div className="hori-line"></div>
          
          {/* Services */}
          <section id="services" className="services section-padding" data-scroll-index="3">
              <div className="container">
                  <div className="row"><div className="col-md-12"><h2 className="section-title">Our <span>Services</span></h2></div></div>
                  <div className="hori-line"></div>
                  <div className="row">
                      <div className="col-md-4"><div className="item"><img src="img/icons/ARCHITECTURE.png" alt=""/><h5>Architecture</h5><div className="line"></div><div className="numb">01</div></div></div>
                      <div className="col-md-4"><div className="item"><img src="img/icons/STRUCTURE.png" alt=""/><h5>Structure</h5><div className="line"></div><div className="numb">02</div></div></div>
                      <div className="col-md-4"><div className="item"><img src="img/icons/RENOVATION.png" alt=""/><h5>Renovation</h5><div className="line"></div><div className="numb">03</div></div></div>
                  </div>
              </div>
          </section>

          <div className="hori-line"></div>
          
          {/* Contact */}
          <section id="contact" className="section-padding" data-scroll-index="7">
              <div className="container">
                  <div className="row"><div className="col-md-12 animate-box" data-animate-effect="fadeInUp"><h2 className="section-title">Contact <span>Us</span></h2></div></div>
                  <div className="hori-line"></div>
                  <div className="row">
                      <div className="col-md-4 mb-30 animate-box" data-animate-effect="fadeInUp"><p>We will do our best to make your dream home the way you want it.</p></div>
                      <div className="col-md-4 mb-30 animate-box" data-animate-effect="fadeInUp"><p><b>Phone :</b><br/>+94 (71) 448 6331<br/></p><p><b>Email :</b><br/>modernhomedesignag@gmail.com<br/></p></div>
                      <div className="col-md-4 animate-box" data-animate-effect="fadeInUp"><p><b>Address :</b><br/>34/11, Buddha Jayanthi Road, Balangoda.<br/></p></div>
                  </div>
              </div>
          </section>

          {/* Testimonials */}
          <section className="testimonials">
              <div className="background bg-img bg-fixed section-padding pb-0" data-background="img/projects/project-R013/Nice-evening-view-at-garden.jpg" data-overlay-dark="3">
                  <div className="container">
                      <div className="row">
                          <div className="col-md-6">
                              <div className="vid-area">
                                  <div className="vid-icon">
                                      <a className="play-button vid" href="https://www.youtube.com/channel/UCnx--bMtj8WmzB2JT5drg5Q">
                                          <svg className="circle-fill"><circle cx="43" cy="43" r="39" stroke="#fff" strokeWidth=".5"></circle></svg>
                                          <svg className="circle-track"><circle cx="43" cy="43" r="39" stroke="none" strokeWidth="1" fill="none"></circle></svg> 
                                          <span className="polygon"><i className="ti-control-play"></i></span> 
                                      </a>
                                  </div>
                                  <div className="cont mt-15 mb-30"><h5>View videos</h5></div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      </div>
    </>
  );
};

export default Home;

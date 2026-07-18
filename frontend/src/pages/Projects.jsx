import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

const Projects = () => {

  useEffect(() => {
    // Re-trigger waypoint animations when items load
    const timer = setTimeout(() => {
        if (window.initAnimations) {
            window.initAnimations();
        }
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="content-wrapper" style={{paddingTop: "80px"}}>
      <section className="projects section-padding2">
        <div className="container">
          <div className="row">
            <div className="col-md-12 animate-box" data-animate-effect="fadeInUp">
              <h2 className="section-title">Our <span>Projects</span></h2>
            </div>
          </div>
          
          <div className="row">
            {projectsData.map((project) => (
              <div key={project.id} className="col-md-6 animate-box" data-animate-effect="fadeInUp">
                  <Link to={`/projects/${project.id}`}>
                      <div className="item">
                          <div className="position-re o-hidden"> 
                              <img src={project.bannerImage} alt={project.title} />
                          </div>
                          <div className="con">
                              <h6>{project.location}</h6>
                              <h5>{project.title}</h5>
                              <div className="line"></div><i className="ti-arrow-right"></i>
                          </div>
                      </div>
                  </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;

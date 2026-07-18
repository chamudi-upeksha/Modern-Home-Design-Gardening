import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projectsData } from '../data/projectsData';

const ProjectDetail = () => {
  const { projectId } = useParams();
  
  // Find the current project
  const currentIndex = projectsData.findIndex(p => p.id === projectId);
  const project = projectsData[currentIndex];

  useEffect(() => {
    // Re-trigger waypoint animations and Magnific Popup
    const timer = setTimeout(() => {
        if (window.initAnimations) {
            window.initAnimations();
        }
    }, 200);
    return () => clearTimeout(timer);
  }, [projectId]);

  if (!project) {
    return <Navigate to="/projects" />;
  }

  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : projectsData[projectsData.length - 1];
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : projectsData[0];

  return (
    <div className="content-wrapper">
      {/* Lines */}
      <section className="content-lines-wrapper">
          <div className="content-lines-inner">
              <div className="content-lines"></div>
          </div>
      </section>

      {/* Header Banner */}
      <section 
        className="banner-header banner-img valign bg-img bg-fixed" 
        data-overlay-darkgray="5"
        style={{ backgroundImage: `url(${project.bannerImage})` }}
      > 
      </section>

      {/* Project Info */}
      <section className="section-padding2">
          <div className="container">
              <div className="row">
                  <div className="col-md-12">
                      <h2 className="section-title2">{project.projectName}</h2>
                  </div>
              </div>
              <div className="hori-line"></div>
              
              <div className="row">
                  <div className="col-md-8">
                    {project.details.map((detail, index) => (
                      <React.Fragment key={index}>
                        <h6>{detail.title}</h6>
                        <p>{detail.description}</p>
                        <div className="hori-line"></div>
                      </React.Fragment>
                    ))}
                  </div>
                  
                  <div className="col-md-4">
                      <p><b>Client : </b> {project.client}</p>
                      <p><b>Project Name : </b> {project.projectName}</p>
                      <p><b>Location : </b> {project.projectLocation}</p>
                  </div>
              </div>

              {/* Gallery Grid */}
              <div className="row mt-30">
                {project.gallery.map((imgSrc, index) => (
                  <div key={index} className="col-md-6 gallery-item">
                      <a href={imgSrc} className="img-zoom">
                          <div className="gallery-box">
                              <div className="gallery-img"> 
                                <img src={imgSrc} className="img-fluid mx-auto d-block" alt={`${project.title} - ${index}`} />
                              </div>
                          </div>
                      </a>
                  </div>
                ))}
              </div>
          </div>
      </section>

      {/* Prev-Next Projects */}
      <section className="projects-prev-next">
          <div className="container">
              <div className="row">
                  <div className="col-md-12">
                      <div className="d-sm-flex align-items-center justify-content-between">
                          <div className="projects-prev-next-left">
                              <Link to={`/projects/${prevProject.id}`}> <i className="ti-angle-left"></i> Previous Project</Link>
                          </div> 
                          <Link to="/projects"><i className="ti-layout-grid3-alt"></i></Link>
                          <div className="projects-prev-next-right"> 
                            <Link to={`/projects/${nextProject.id}`}>Next Project <i className="ti-angle-right"></i></Link> 
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>
    </div>
  );
};

export default ProjectDetail;

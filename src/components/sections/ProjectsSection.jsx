
import React, { useState } from 'react';

const ProjectsSection = () => {
  const [expandedProject, setExpandedProject] = useState(null);

  const projects = [
    {
      id: 'attire',
      name: 'ATTIRE',
      description:
        'A full-stack fashion e-commerce platform featuring dynamic product discovery, product management, customer reviews, and cloud-based image delivery.',
      fullDescription:
        'Built with Next.js, TypeScript, PostgreSQL, and Cloudinary, ATTIRE provides a complete fashion storefront with dynamic product browsing, structured product management, customer reviews, and responsive shopping experiences. Developed RESTful APIs and integrated cloud image delivery for efficient product content management.',
      image: '/attire.png',
      url: 'https://attire-fashion-three.vercel.app/',
    },
    {
      id: 'fairgig',
      name: 'FairGig',
      description:
        'A gig worker income and rights platform featuring earnings tracking, screenshot verification, anomaly detection, and grievance management.',
      fullDescription:
        'Architected a 7-service microservices system comprising 5 Node.js/Express and 2 FastAPI services behind an API Gateway. Implemented JWT authentication, role-based workflows for workers, verifiers, and advocates, Python-based anomaly detection, income analytics, and grievance management. Also implemented a Cloudflare reverse-proxy architecture to resolve cross-subdomain JWT cookie propagation issues.',
      image: '/fairgig.png',
      url: 'https://fairgig.vercel.app',
    },
    {
      id: 'spylt',
      name: 'SPYLT',
      description:
        'An interactive product showcase website for a protein milk brand, featuring immersive animations, dynamic product displays, and scroll-driven storytelling.',
      fullDescription:
        'Developed a visually engaging product landing page inspired by modern beverage branding, using React, GSAP, and advanced CSS animations. Implemented scroll-triggered transitions, animated product can interactions, dynamic visual compositions, and smooth section navigation to create an immersive browsing experience.',
      image: '/SPYLT.png',
      url: 'https://can-fusion-wtjl.vercel.app/',
    },
  ];

  const toggleDescription = (id) => {
    setExpandedProject((current) => (current === id ? null : id));
  };

  return (
    <div className="mt-24 w-full">
      <h1
        className="font-bold leading-none tracking-normal text-white text-6xl sm:text-7xl md:text-[90px]"
        style={{
          color: '#FFFFFF',
          backgroundColor: 'rgba(0, 0, 0, 0)',
          fontFamily: 'Poppins, "Poppins Placeholder", sans-serif',
        }}
      >
        RECENT
      </h1>

      <h1
        className="font-bold leading-none tracking-normal text-[rgba(182,180,189,0.2)] text-6xl sm:text-7xl md:text-[90px]"
        style={{
          fontFamily: 'Poppins, "Poppins Placeholder", sans-serif',
        }}
      >
        PROJECTS
      </h1>

      {/* Project Cards */}
      <div className="flex flex-col gap-4 sm:gap-5 mt-8 sm:mt-10 w-full pr-0 sm:pr-4 md:pr-8">
        {projects.map((project) => {
          const isExpanded = expandedProject === project.id;

          return (
            <div
              key={project.id}
              className="flex flex-col p-3.5 sm:p-5 rounded-xl bg-[#151312] hover:bg-[#FFFFFF08] transition-colors duration-300"
            >
              <div className="flex items-center gap-3.5 sm:gap-6">
                {/* Project Link and Thumbnail */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name}`}
                  className="w-[110px] sm:w-[170px] md:w-[190px] h-[85px] sm:h-[130px] md:h-[145px] rounded-lg sm:rounded-xl overflow-hidden flex-shrink-0 bg-[#1E1C1A]"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </a>

                {/* Project Information */}
                <div className="flex flex-col justify-center flex-1 min-w-0 py-0.5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline"
                  >
                    <h3
                      className="text-white text-lg sm:text-2xl md:text-3xl font-bold tracking-tight leading-tight"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {project.name}
                    </h3>

                    <p
                      className="text-[#8E8C95] text-xs sm:text-[15px] font-normal mt-1 sm:mt-2 leading-snug sm:leading-relaxed max-w-xl"
                      style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                      {project.description}
                    </p>
                  </a>

                  {/* Read More */}
                  <button
                    type="button"
                    onClick={() => toggleDescription(project.id)}
                    className="text-[#F85B2B] text-xs sm:text-sm font-medium mt-2 w-fit hover:text-white transition-colors duration-300"
                  >
                    {isExpanded ? 'Show less −' : 'Read more +'}
                  </button>
                </div>

                {/* Arrow */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name}`}
                  className="text-[#F85B2B] flex-shrink-0 transition-transform duration-300 hover:translate-x-1.5 hover:-translate-y-1.5"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </div>

              {/* Expanded Description */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p
                    className="text-[#A5A2AA] text-xs sm:text-sm leading-relaxed max-w-3xl"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    {project.fullDescription}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectsSection;

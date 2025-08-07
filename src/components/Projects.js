import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';

const StyledProjectsSection = styled.section`
  max-width: 1000px;
`;

const StyledProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  grid-gap: 15px;
  position: relative;
  margin-top: 50px;
`;

const StyledProject = styled(motion.div)`
  position: relative;
  cursor: default;
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

  &:hover,
  &:focus {
    .project-inner {
      transform: translateY(-7px);
    }
  }
`;

const StyledProjectInner = styled.div`
  box-shadow: 0 10px 30px -15px var(--navy-shadow);
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  height: 100%;
  padding: 2rem 1.75rem;
  border-radius: 4px;
  background-color: var(--light-navy);
  
  &:hover {
    box-shadow: 0 20px 30px -15px var(--navy-shadow);
  }
`;

const StyledProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
  width: 100%;
`;

const StyledFolder = styled.div`
  color: var(--green);
  svg {
    width: 40px;
    height: 40px;
  }
`;

const StyledLinks = styled.div`
  display: flex;
  align-items: center;
  margin-right: -10px;
  color: var(--light-slate);

  a {
    padding: 5px 10px;
    
    svg {
      width: 20px;
      height: 20px;
    }
    
    &:hover,
    &:focus {
      color: var(--green);
    }
  }
`;

const StyledProjectName = styled.h3`
  margin: 0 0 10px;
  color: var(--lightest-slate);
  font-size: var(--fz-xxl);
`;

const StyledProjectDescription = styled.div`
  color: var(--light-slate);
  font-size: 17px;
`;

const StyledTechList = styled.ul`
  display: flex;
  align-items: flex-end;
  flex-grow: 1;
  flex-wrap: wrap;
  padding: 0;
  margin: 20px 0 0 0;
  list-style: none;

  li {
    font-family: var(--font-mono);
    font-size: var(--fz-xxs);
    line-height: 1.75;
    margin: 0 15px 5px 0;
    color: var(--light-slate);
    &:last-of-type {
      margin-right: 0;
    }
  }
`;

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  
  const featuredProjects = [
    {
      title: 'AI-Powered Task Manager',
      description: 'A smart task management application that uses machine learning to prioritize and categorize tasks based on user behavior and task importance.',
      tech: ['React', 'Node.js', 'TensorFlow.js', 'MongoDB'],
      github: 'https://github.com',
      external: 'https://example.com',
    },
    {
      title: 'E-commerce Platform',
      description: 'A full-featured online store with product search, user authentication, shopping cart, and secure payment processing integration.',
      tech: ['React', 'Redux', 'Express', 'Stripe API', 'PostgreSQL'],
      github: 'https://github.com',
      external: 'https://example.com',
    },
    {
      title: 'Real-time Chat Application',
      description: 'A messaging platform that allows users to communicate in real-time, create group chats, share media, and maintain conversation history.',
      tech: ['React', 'Socket.io', 'Express', 'Redis', 'AWS S3'],
      github: 'https://github.com',
      external: 'https://example.com',
    },
    {
      title: 'Personal Finance Dashboard',
      description: 'An application to help users track expenses, set budgets, visualize spending patterns, and plan financial goals.',
      tech: ['Vue.js', 'D3.js', 'Firebase', 'Chart.js'],
      github: 'https://github.com',
      external: 'https://example.com',
    },
    {
      title: 'Health & Fitness Tracker',
      description: 'A comprehensive app for monitoring workout routines, nutrition, sleep patterns, and health metrics with personalized recommendations.',
      tech: ['React Native', 'GraphQL', 'Apollo', 'MongoDB'],
      github: 'https://github.com',
      external: 'https://example.com',
    },
    {
      title: 'Weather Forecast App',
      description: 'A weather application that provides accurate forecasts, historical weather data, and visual representations of weather patterns.',
      tech: ['JavaScript', 'OpenWeather API', 'Chart.js', 'Geolocation API'],
      github: 'https://github.com',
      external: 'https://example.com',
    },
  ];

  return (
    <StyledProjectsSection id="projects" ref={ref}>
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <span className="number">03.</span> Some Things I've Built
      </motion.h2>
      
      <StyledProjectsGrid>
        {featuredProjects.map((project, i) => (
          <StyledProject
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <StyledProjectInner className="project-inner">
              <header>
                <StyledProjectHeader>
                  <StyledFolder>
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="feather feather-folder">
                      <title>Folder</title>
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </StyledFolder>
                  
                  <StyledLinks>
                    <a href={project.github} aria-label="GitHub Link" target="_blank" rel="noopener noreferrer">
                      <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github">
                        <title>GitHub</title>
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                      </svg>
                    </a>
                    <a href={project.external} aria-label="External Link" target="_blank" rel="noopener noreferrer">
                      <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-external-link">
                        <title>External Link</title>
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </a>
                  </StyledLinks>
                </StyledProjectHeader>
                
                <StyledProjectName>{project.title}</StyledProjectName>
                <StyledProjectDescription>{project.description}</StyledProjectDescription>
              </header>
              
              <footer>
                <StyledTechList>
                  {project.tech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </StyledTechList>
              </footer>
            </StyledProjectInner>
          </StyledProject>
        ))}
      </StyledProjectsGrid>
    </StyledProjectsSection>
  );
};

export default Projects;
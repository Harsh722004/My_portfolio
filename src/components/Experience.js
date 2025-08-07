import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const StyledExperienceSection = styled.section`
  max-width: 900px;
`;

const StyledTabContainer = styled.div`
  display: flex;
  align-items: flex-start;
  position: relative;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const StyledTabList = styled.div`
  position: relative;
  z-index: 3;
  width: max-content;
  padding: 0;
  margin: 0;
  list-style: none;

  @media (max-width: 768px) {
    display: flex;
    overflow-x: auto;
    width: calc(100% + 50px);
    margin-left: -25px;
    margin-bottom: 30px;
  }
`;

const StyledTabButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 120px;
  height: 42px;
  padding: 0 20px 2px;
  border: none;
  border-left: 2px solid ${props => props.isActive ? 'var(--green)' : 'var(--lightest-navy)'};
  background-color: transparent;
  color: ${props => props.isActive ? 'var(--green)' : 'var(--slate)'};
  font-family: var(--font-mono);
  font-size: var(--fz-xs);
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

  &:hover {
    background-color: var(--light-navy);
    color: var(--green);
  }

  @media (max-width: 768px) {
    min-width: 120px;
    padding: 0 15px;
    border-left: 0;
    border-bottom: 2px solid ${props => props.isActive ? 'var(--green)' : 'var(--lightest-navy)'};
  }
`;

const StyledTabPanels = styled.div`
  position: relative;
  width: 100%;
  margin-left: 20px;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const StyledTabPanel = styled(motion.div)`
  width: 100%;
  height: auto;
  padding: 10px 5px;
`;

const StyledJobTitle = styled.h3`
  margin-bottom: 5px;
  font-size: var(--fz-xxl);
  font-weight: 500;
  color: var(--lightest-slate);

  .company {
    color: var(--green);
  }
`;

const StyledJobDetails = styled.div`
  margin-bottom: 25px;
  color: var(--light-slate);
  font-family: var(--font-mono);
  font-size: var(--fz-xs);
`;

const StyledJobDescription = styled.div`
  position: relative;
  
  ul {
    padding: 0;
    margin: 0;
    list-style: none;
    
    li {
      position: relative;
      padding-left: 30px;
      margin-bottom: 10px;
      
      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
      }
    }
  }
`;

const Experience = () => {
  const [activeTabId, setActiveTabId] = useState(0);
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  
  const jobs = [
    {
      company: 'Tech Innovate',
      title: 'Software Engineer',
      range: 'January 2021 - Present',
      duties: [
        'Developed and maintained web applications using React, Node.js, and AWS',
        'Collaborated with design team to implement responsive user interfaces',
        'Improved API performance by 40% through code optimization and caching strategies',
        'Mentored junior developers and conducted technical interviews for potential hires',
        'Implemented CI/CD pipelines using GitHub Actions to streamline deployment process'
      ]
    },
    {
      company: 'DataCraft Solutions',
      title: 'Full Stack Developer',
      range: 'June 2019 - December 2020',
      duties: [
        'Built RESTful APIs using Node.js and Express for enterprise applications',
        'Created data visualization dashboards using D3.js and React',
        'Managed database schemas and queries for PostgreSQL databases',
        'Implemented authentication systems using JWT tokens',
        'Participated in Agile development processes including daily stand-ups and sprint planning'
      ]
    },
    {
      company: 'WebFusion',
      title: 'Frontend Developer Intern',
      range: 'January 2019 - May 2019',
      duties: [
        'Assisted in developing responsive web applications using HTML, CSS, and JavaScript',
        'Implemented UI components based on designer specifications',
        'Debugged cross-browser compatibility issues',
        'Learned and applied best practices in version control using Git',
        'Participated in code reviews to improve code quality'
      ]
    }
  ];

  return (
    <StyledExperienceSection id="experience" ref={ref}>
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <span className="number">02.</span> Where I've Worked
      </motion.h2>
      
      <StyledTabContainer>
        <StyledTabList role="tablist">
          {jobs.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.1 }}
            >
              <StyledTabButton
                isActive={activeTabId === i}
                onClick={() => setActiveTabId(i)}
                role="tab"
                aria-selected={activeTabId === i}
              >
                {job.company}
              </StyledTabButton>
            </motion.div>
          ))}
        </StyledTabList>
        
        <StyledTabPanels>
          {jobs.map((job, i) => (
            <StyledTabPanel
              key={i}
              role="tabpanel"
              hidden={activeTabId !== i}
              initial={{ opacity: 0, y: 20 }}
              animate={activeTabId === i && inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <StyledJobTitle>
                <span>{job.title}</span>{' '}
                <span className="company">@ {job.company}</span>
              </StyledJobTitle>
              
              <StyledJobDetails>
                <div>{job.range}</div>
              </StyledJobDetails>
              
              <StyledJobDescription>
                <ul>
                  {job.duties.map((duty, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={activeTabId === i && inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                    >
                      {duty}
                    </motion.li>
                  ))}
                </ul>
              </StyledJobDescription>
            </StyledTabPanel>
          ))}
        </StyledTabPanels>
      </StyledTabContainer>
    </StyledExperienceSection>
  );
};

export default Experience;
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const StyledAboutSection = styled.section`
  max-width: 900px;
`;

const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(140px, 200px));
    gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;

const StyledPic = styled.div`
  position: relative;
  max-width: 300px;
  
  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    display: block;
    position: relative;
    width: 100%;
    border-radius: 4px;
    background-color: var(--green);

    &:hover,
    &:focus {
      background: transparent;
      outline: 0;

      &:after {
        top: 15px;
        left: 15px;
      }

      .img {
        filter: none;
        mix-blend-mode: normal;
      }
    }

    .img {
      position: relative;
      border-radius: 4px;
      mix-blend-mode: multiply;
      filter: grayscale(100%) contrast(1);
      transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 4px;
      transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: var(--navy);
      mix-blend-mode: screen;
    }

    &:after {
      border: 2px solid var(--green);
      top: 20px;
      left: 20px;
      z-index: -1;
    }
  }
`;

const StyledAboutContent = styled.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 50px;

  @media (max-width: 768px) {
    display: block;
  }
`;

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const skills = [
    'JavaScript (ES6+)',
    
    'React',
    'Node.js',
    'C++',
    'HTML & CSS',
    'SQL',
    'Express',
    'MongoDB',
    
    
    'Git',
  ];

  return (
    <StyledAboutSection id="about" ref={ref}>
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <span className="number">01.</span> About Me
      </motion.h2>

      <StyledAboutContent>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <StyledText>
            <motion.p variants={containerVariants}>
              Hello! I'm Harsh, a software developer with a passion for creating digital
              experiences that make a positive impact. My journey in programming started during
              my undergraduate studies, where I discovered the joy of solving complex problems
              through code.
            </motion.p>
            
            <motion.p variants={containerVariants}>
              Fast-forward to today, and I've had the privilege of working on diverse projects
              ranging from web applications to data analysis tools. My focus is on building 
              software that is not only functional but also intuitive and accessible to users.
            </motion.p>

            <motion.p variants={containerVariants}>
              I'm deeply interested in the intersection of technology and user experience. 
              I believe that the best software solutions come from understanding the needs and 
              behaviors of the people who use them.
            </motion.p>

            <motion.p variants={containerVariants}>
              Here are a few technologies I've been working with recently:
            </motion.p>

            <ul className="skills-list">
              {skills.map((skill, i) => (
                <motion.li 
                  key={i}
                  variants={containerVariants}
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </StyledText>
        </motion.div>

        <StyledPic>
          <motion.div 
            className="wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            <div className="img">
              {/* Placeholder for profile image */}
              <svg 
                viewBox="0 0 300 300" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: '100%' }}
              >
                <rect width="300" height="300" fill="#64ffda" fillOpacity="0.1" />
                <text 
                  x="150" 
                  y="150" 
                  dominantBaseline="middle" 
                  textAnchor="middle" 
                  fill="#64ffda"
                  style={{ 
                    fontSize: '22px', 
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  Profile Image
                </text>
              </svg>
            </div>
          </motion.div>
        </StyledPic>
      </StyledAboutContent>
    </StyledAboutSection>
  );
};

export default About;
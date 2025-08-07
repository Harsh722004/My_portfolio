import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const StyledSkillsSection = styled.section`
  max-width: 900px;
`;

const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
`;

const SkillCategory = styled(motion.div)`
  background-color: var(--light-navy);
  border-radius: 4px;
  padding: 20px;
  box-shadow: 0 10px 30px -15px var(--navy-shadow);
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
  
  &:hover {
    transform: translateY(-7px);
    box-shadow: 0 20px 30px -15px var(--navy-shadow);
  }

  h3 {
    color: var(--green);
    font-size: var(--fz-lg);
    margin-top: 0;
    margin-bottom: 20px;
    border-bottom: 1px solid var(--lightest-navy);
    padding-bottom: 10px;
  }

  ul {
    padding-left: 0;
    list-style: none;
    margin-bottom: 0;
    
    li {
      position: relative;
      padding-left: 20px;
      margin-bottom: 10px;
      color: var(--slate);
      font-family: var(--font-mono);
      font-size: var(--fz-sm);
      
      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
        line-height: 20px;
      }
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
`;

const SkillBar = styled.div`
  width: 100%;
  background-color: var(--lightest-navy);
  height: 6px;
  border-radius: 3px;
  margin-bottom: 15px;
  position: relative;
  overflow: hidden;
`;

const SkillProgress = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background-color: var(--green);
  border-radius: 3px;
`;

const SkillLevel = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
  font-family: var(--font-mono);
  font-size: var(--fz-xs);
  color: var(--light-slate);
`;

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    },
  };

  const skills = {
    'Frontend Development': [
      { name: 'JavaScript', level: 90 },
      { name: 'React', level: 85 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'TypeScript', level: 75 },
      { name: 'Redux', level: 80 },
    ],
    'Backend Development': [
      { name: 'Node.js', level: 80 },
      { name: 'Express', level: 75 },
      { name: 'Python', level: 70 },
      { name: 'RESTful APIs', level: 85 },
      { name: 'GraphQL', level: 65 },
    ],
    'Database & DevOps': [
      { name: 'PostgreSQL', level: 75 },
      { name: 'MongoDB', level: 80 },
      { name: 'Docker', level: 65 },
      { name: 'AWS', level: 70 },
      { name: 'CI/CD', level: 60 },
    ],
    'Tools & Others': [
      { name: 'Git', level: 90 },
      { name: 'Figma/Adobe XD', level: 65 },
      { name: 'Agile/Scrum', level: 80 },
      { name: 'Webpack', level: 70 },
      { name: 'Jest', level: 75 },
    ],
  };

  return (
    <StyledSkillsSection id="skills" ref={ref}>
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <span className="number">04.</span> Skills
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <SkillsContainer>
          {Object.entries(skills).map(([category, categorySkills], i) => (
            <SkillCategory
              key={i}
              variants={itemVariants}
            >
              <h3>{category}</h3>
              <div>
                {categorySkills.map((skill, j) => (
                  <div key={j}>
                    <SkillLevel>
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </SkillLevel>
                    <SkillBar>
                      <SkillProgress 
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.2 + (j * 0.1) }}
                      />
                    </SkillBar>
                  </div>
                ))}
              </div>
            </SkillCategory>
          ))}
        </SkillsContainer>
      </motion.div>
    </StyledSkillsSection>
  );
};

export default Skills;
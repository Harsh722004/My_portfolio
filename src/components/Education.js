import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const StyledEducationSection = styled.section`
  max-width: 900px;
`;

const TimelineContainer = styled.div`
  position: relative;
  margin-top: 50px;
  margin-left: 20px;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 2px;
    background-color: var(--lightest-navy);
  }
`;

const TimelineItem = styled(motion.div)`
  position: relative;
  margin-bottom: 50px;
  padding-left: 30px;

  &:last-child {
    margin-bottom: 0;
  }

  &:before {
    content: '';
    position: absolute;
    left: -7px;
    top: 5px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background-color: var(--green);
    box-shadow: 0 0 0 4px var(--navy);
  }
`;

const TimelineDate = styled.div`
  font-family: var(--font-mono);
  font-size: var(--fz-xs);
  color: var(--green);
  margin-bottom: 5px;
`;

const TimelineTitle = styled.h3`
  font-size: var(--fz-xl);
  margin: 0 0 5px;
  color: var(--lightest-slate);
`;

const TimelineSubtitle = styled.h4`
  font-size: var(--fz-md);
  margin: 0 0 15px;
  color: var(--slate);
  font-weight: 400;
`;

const TimelineContent = styled.div`
  color: var(--light-slate);
  font-size: var(--fz-md);
  line-height: 1.6;

  ul {
    padding-left: 20px;
    margin-top: 10px;
    
    li {
      margin-bottom: 5px;
      position: relative;
      
      &:before {
        content: '▹';
        position: absolute;
        left: -20px;
        color: var(--green);
      }
    }
  }
`;

const Education = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  
  const educationItems = [
    {
      date: '2018 - 2020',
      degree: 'Master of Science in Computer Science',
      institution: 'Stanford University',
      description: 'Specialized in Artificial Intelligence and Machine Learning with a focus on Natural Language Processing.',
      highlights: [
        'Thesis: "Deep Learning Approaches for Text Summarization"',
        'GPA: 3.9/4.0',
        'Teaching Assistant for Introduction to Machine Learning course',
        'Member of the university\'s AI research group'
      ]
    },
    {
      date: '2014 - 2018',
      degree: 'Bachelor of Science in Computer Engineering',
      institution: 'University of California, Berkeley',
      description: 'Comprehensive education in computer architecture, algorithms, and software development.',
      highlights: [
        'Senior Project: Developed a real-time collaborative code editor',
        'GPA: 3.8/4.0',
        'Dean\'s List: 7 semesters',
        'Undergraduate Research Assistant in Distributed Systems Lab'
      ]
    },
    {
      date: '2021',
      degree: 'Professional Certification in Cloud Computing',
      institution: 'Amazon Web Services (AWS)',
      description: 'Advanced certification covering cloud architecture, services, and best practices.',
      highlights: [
        'AWS Certified Solutions Architect - Professional',
        'AWS Certified Developer - Associate',
        'Completed hands-on projects deploying scalable web applications'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    },
  };

  return (
    <StyledEducationSection id="education" ref={ref}>
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <span className="number">05.</span> Education
      </motion.h2>
      
      <TimelineContainer
        as={motion.div}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {educationItems.map((item, i) => (
          <TimelineItem key={i} variants={itemVariants}>
            <TimelineDate>{item.date}</TimelineDate>
            <TimelineTitle>{item.degree}</TimelineTitle>
            <TimelineSubtitle>{item.institution}</TimelineSubtitle>
            <TimelineContent>
              <p>{item.description}</p>
              <ul>
                {item.highlights.map((highlight, j) => (
                  <li key={j}>{highlight}</li>
                ))}
              </ul>
            </TimelineContent>
          </TimelineItem>
        ))}
      </TimelineContainer>
    </StyledEducationSection>
  );
};

export default Education;
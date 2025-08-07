import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';

const HeroSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: 100vh;
  padding: 0;
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const StyledGreeting = styled(motion.h1)`
  color: var(--green);
  margin: 0 0 20px 4px;
  font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
  font-family: var(--font-mono);
  font-weight: 400;
`;

const StyledName = styled(motion.h2)`
  margin: 0;
  font-size: clamp(40px, 8vw, 80px);
  font-weight: 700;
  line-height: 1.1;
`;

const StyledSubtitle = styled(motion.h3)`
  margin: 10px 0 0;
  color: var(--slate);
  font-size: clamp(30px, 7vw, 60px);
  font-weight: 600;
  line-height: 1.1;
`;

const StyledDescription = styled(motion.div)`
  margin: 25px 0 0;
  max-width: 600px;
  font-size: var(--fz-lg);
  color: var(--slate);
  font-weight: 400;
  line-height: 1.6;
`;

const StyledButton = styled(motion.a)`
  color: var(--green);
  background-color: transparent;
  border: 1px solid var(--green);
  border-radius: 4px;
  padding: 1.25rem 1.75rem;
  font-size: var(--fz-sm);
  font-family: var(--font-mono);
  line-height: 1;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
  margin-top: 50px;
  
  &:hover,
  &:focus {
    background-color: var(--green-tint);
    outline: none;
  }
`;

const TypingEffect = ({ text, delay = 100 }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(currentIndex + 1);
      }, delay);
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, delay]);

  return (
    <>
      {displayText}
      {currentIndex < text.length && <span className="typed-cursor">|</span>}
    </>
  );
};

const Hero = () => {
  return (
    <HeroSection id="home">
      <HeroContent>
        <StyledGreeting
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <TypingEffect text="Hi, my name is" delay={70} />
        </StyledGreeting>
        
        <StyledName
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Harsh Deshwal.
        </StyledName>
        
        <StyledSubtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          I build things for the web.
        </StyledSubtitle>
        
        <StyledDescription
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <p className="code-block">
            <div className="code-content">
              I'm a software developer specializing in building exceptional digital experiences.
              Currently, I'm focused on building accessible, human-centered products using the latest
              technologies in web and mobile development.
            </div>
          </p>
        </StyledDescription>
        
        <StyledButton
          href="#projects"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          Check out my work!
        </StyledButton>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;
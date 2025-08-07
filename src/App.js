import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import './App.css';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

// Define theme
const theme = {
  mixins: {
    flexCenter: `
      display: flex;
      justify-content: center;
      align-items: center;
    `,
    flexBetween: `
      display: flex;
      justify-content: space-between;
      align-items: center;
    `,
  },
};

const StyledMainContainer = styled.main`
  counter-reset: section;
`;

const StyledSection = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 100px 0;
  
  @media (max-width: 768px) {
    padding: 80px 0;
  }
  
  @media (max-width: 480px) {
    padding: 60px 0;
  }
`;

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <>
                {loading ? (
                  <div className="loader-container">
                    <div className="loader">
                      <div className="box box1">
                        <div></div>
                      </div>
                      <div className="box box2">
                        <div></div>
                      </div>
                      <div className="box box3">
                        <div></div>
                      </div>
                      <div className="box box4">
                        <div></div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <Header />
                    <StyledMainContainer className="fillHeight">
                      <StyledSection id="hero">
                        <Hero />
                      </StyledSection>
                      
                      <StyledSection id="about">
                        <About />
                      </StyledSection>
                      
                      <StyledSection id="experience">
                        <Experience />
                      </StyledSection>
                      
                      <StyledSection id="projects">
                        <Projects />
                      </StyledSection>
                      
                      <StyledSection id="skills">
                        <Skills />
                      </StyledSection>
                      
                      <StyledSection id="education">
                        <Education />
                      </StyledSection>
                      
                      <StyledSection id="contact">
                        <Contact />
                      </StyledSection>
                    </StyledMainContainer>
                    
                    <Footer />
                  </>
                )}
              </>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
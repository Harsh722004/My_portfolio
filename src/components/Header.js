import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const StyledHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  top: 0;
  z-index: 11;
  padding: 0 50px;
  width: 100%;
  height: 70px;
  background-color: rgba(10, 25, 47, 0.85);
  backdrop-filter: blur(10px);
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
  
  ${props => props.scrollDirection === 'down' && !props.scrolledToTop && `
    height: 60px;
    transform: translateY(-70px);
    box-shadow: 0 10px 30px -10px rgba(2, 12, 27, 0.7);
  `}
  
  ${props => props.scrollDirection === 'up' && !props.scrolledToTop && `
    height: 60px;
    transform: translateY(0px);
    box-shadow: 0 10px 30px -10px rgba(2, 12, 27, 0.7);
  `}
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  width: 100%;
  color: var(--lightest-slate);
  font-family: var(--font-mono);
  counter-reset: item 0;
  z-index: 12;
`;

const Logo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  
  a {
    color: var(--green);
    width: 42px;
    height: 42px;
    position: relative;
    font-size: 28px;
    font-weight: 700;
    
    &:hover {
      color: var(--green-tint);
    }
  }
`;

const Links = styled.div`
  display: flex;
  align-items: center;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavList = styled.ul`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0;
  margin: 0;
  list-style: none;
`;

const NavItem = styled.li`
  margin: 0 5px;
  position: relative;
  counter-increment: item 1;
  
  a {
    padding: 10px;
    color: var(--lightest-slate);
    
    &:hover {
      color: var(--green);
    }
    
    &::before {
      content: '0' counter(item) '.';
      margin-right: 5px;
      color: var(--green);
      font-size: var(--fz-xxs);
      text-align: right;
    }
  }
`;

const ResumeButton = styled.a`
  color: var(--green);
  background-color: transparent;
  border: 1px solid var(--green);
  border-radius: 4px;
  padding: 0.75rem 1rem;
  font-family: var(--font-mono);
  font-size: var(--fz-xs);
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
  margin-left: 15px;
  
  &:hover,
  &:focus {
    background-color: var(--green-tint);
    outline: none;
  }
`;

const HamburgerButton = styled.button`
  display: none;
  
  @media (max-width: 768px) {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 10;
    margin-right: -15px;
    padding: 15px;
    border: 0;
    background-color: transparent;
    color: ${props => (props.menuOpen ? 'var(--green)' : 'var(--lightest-slate)')};
    text-transform: none;
    transition-timing-function: linear;
    transition-duration: 0.15s;
    transition-property: opacity, filter;
  }
`;

const MobileMenu = styled.aside`
  display: none;
  
  @media (max-width: 768px) {
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    bottom: 0;
    right: 0;
    padding: 50px 10px;
    width: min(75vw, 400px);
    height: 100vh;
    outline: 0;
    background-color: var(--light-navy);
    box-shadow: -10px 0px 30px -15px rgba(2, 12, 27, 0.7);
    z-index: 9;
    transform: ${props => (props.menuOpen ? 'translateX(0vw)' : 'translateX(100vw)')};
    visibility: ${props => (props.menuOpen ? 'visible' : 'hidden')};
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
  }
  
  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    flex-direction: column;
    color: var(--lightest-slate);
    font-family: var(--font-mono);
    text-align: center;
  }
  
  ul {
    padding: 0;
    margin: 0;
    list-style: none;
    width: 100%;
    
    li {
      position: relative;
      margin: 0 auto 20px;
      counter-increment: item 1;
      font-size: clamp(var(--fz-sm), 4vw, var(--fz-lg));
      
      a {
        display: block;
        text-decoration: none;
        color: var(--lightest-slate);
        padding: 3px 20px 20px;
        width: 100%;
        
        &:before {
          content: '0' counter(item) '.';
          display: block;
          margin-bottom: 5px;
          color: var(--green);
          font-size: var(--fz-sm);
        }
      }
    }
  }
  
  .resume-link {
    color: var(--green);
    background-color: transparent;
    border: 1px solid var(--green);
    border-radius: 4px;
    padding: 18px 50px;
    margin: 10% auto 0;
    width: max-content;
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    line-height: 1;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    
    &:hover,
    &:focus {
      background-color: var(--green-tint);
      outline: none;
    }
  }
`;

const Header = () => {
  const [scrollDirection, setScrollDirection] = useState('none');
  const [prevScrollY, setPrevScrollY] = useState(0);
  const [scrolledToTop, setScrolledToTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    const scrolledToTop = currentScrollY < 50;
    
    setScrolledToTop(scrolledToTop);
    
    if (currentScrollY < 0) {
      setScrollDirection('up');
    } else if (currentScrollY > prevScrollY && !scrolledToTop) {
      setScrollDirection('down');
    } else if (currentScrollY < prevScrollY && !scrolledToTop) {
      setScrollDirection('up');
    }
    
    setPrevScrollY(currentScrollY);
  };
  
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollY]);
  
  const toggleMenu = () => setMenuOpen(!menuOpen);
  
  useEffect(() => {
    // Disable scrolling when mobile menu is open
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);
  
  const navItems = [
    { name: 'About', url: '#about' },
    { name: 'Experience', url: '#experience' },
    { name: 'Projects', url: '#projects' },
    { name: 'Skills', url: '#skills' },
    { name: 'Education', url: '#education' },
    { name: 'Contact', url: '#contact' }
  ];

  return (
    <StyledHeader scrollDirection={scrollDirection} scrolledToTop={scrolledToTop}>
      <Nav>
        <Logo>
          <a href="/">H</a>
        </Logo>
        
        <Links>
          <NavList>
            {navItems.map(({ name, url }, i) => (
              <NavItem key={i}>
                <a href={url}>{name}</a>
              </NavItem>
            ))}
          </NavList>
          
          <ResumeButton href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </ResumeButton>
        </Links>
        
        <HamburgerButton 
          menuOpen={menuOpen} 
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
        >
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </HamburgerButton>
        
        <MobileMenu menuOpen={menuOpen}>
          <nav>
            <ul>
              {navItems.map(({ name, url }, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.1 }}
                >
                  <a href={url} onClick={() => setMenuOpen(false)}>
                    {name}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a className="resume-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </nav>
        </MobileMenu>
      </Nav>
    </StyledHeader>
  );
};

export default Header;
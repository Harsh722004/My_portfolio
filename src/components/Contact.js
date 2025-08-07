import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const StyledContactSection = styled.section`
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
`;

const StyledContactTitle = styled.h2`
  font-size: clamp(40px, 5vw, 60px);
  margin: 0;
`;

const StyledContactTagline = styled.h3`
  color: var(--green);
  font-family: var(--font-mono);
  font-size: var(--fz-md);
  font-weight: 400;
  margin-top: 10px;
  margin-bottom: 30px;
`;

const StyledDescription = styled.p`
  color: var(--slate);
  margin-bottom: 50px;
  font-size: var(--fz-lg);
`;

const ContactForm = styled(motion.form)`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 10px;
  color: var(--lightest-slate);
  font-family: var(--font-mono);
  font-size: var(--fz-sm);
  text-align: left;
`;

const FormInput = styled.input`
  width: 100%;
  height: 50px;
  padding: 12px 15px;
  border: 1px solid var(--lightest-navy);
  border-radius: 4px;
  background-color: var(--light-navy);
  color: var(--lightest-slate);
  font-family: var(--font-mono);
  font-size: var(--fz-sm);
  
  &:focus {
    outline: none;
    border-color: var(--green);
    box-shadow: 0 0 0 2px rgba(100, 255, 218, 0.2);
  }
`;

const FormTextArea = styled.textarea`
  width: 100%;
  min-height: 150px;
  padding: 12px 15px;
  border: 1px solid var(--lightest-navy);
  border-radius: 4px;
  background-color: var(--light-navy);
  color: var(--lightest-slate);
  font-family: var(--font-mono);
  font-size: var(--fz-sm);
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: var(--green);
    box-shadow: 0 0 0 2px rgba(100, 255, 218, 0.2);
  }
`;

const SubmitButton = styled(motion.button)`
  color: var(--green);
  background-color: transparent;
  border: 1px solid var(--green);
  border-radius: 4px;
  padding: 1.25rem 1.75rem;
  font-size: var(--fz-sm);
  font-family: var(--font-mono);
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
  margin-top: 20px;
  
  &:hover,
  &:focus {
    background-color: var(--green-tint);
    outline: none;
  }

  &:disabled {
    background-color: var(--navy);
    border-color: var(--slate);
    color: var(--slate);
    cursor: not-allowed;
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Your message has been sent successfully! I will get back to you soon.');
      setMessageType('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitMessage('');
      }, 5000);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    },
  };

  return (
    <StyledContactSection id="contact" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <div className="section-title">
          <span className="number">06.</span> What's Next?
        </div>
        <StyledContactTitle>Get In Touch</StyledContactTitle>
        <StyledContactTagline>
          Have a question or want to work together?
        </StyledContactTagline>
        <StyledDescription>
          I'm currently open to new opportunities and collaborations.
          Whether you have a question or just want to say hi, I'll do my best to get back to you!
        </StyledDescription>
      </motion.div>
      
      <ContactForm
        onSubmit={handleSubmit}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <FormGroup>
          <FormLabel htmlFor="name">Name</FormLabel>
          <FormInput
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </FormGroup>
        
        <FormGroup>
          <FormLabel htmlFor="email">Email</FormLabel>
          <FormInput
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </FormGroup>
        
        <FormGroup>
          <FormLabel htmlFor="subject">Subject</FormLabel>
          <FormInput
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </FormGroup>
        
        <FormGroup>
          <FormLabel htmlFor="message">Message</FormLabel>
          <FormTextArea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </FormGroup>
        
        <SubmitButton
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </SubmitButton>
        
        {submitMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`form-message ${messageType}`}
            style={{
              marginTop: '20px',
              color: messageType === 'success' ? 'var(--green)' : 'var(--orange)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {submitMessage}
          </motion.div>
        )}
      </ContactForm>
    </StyledContactSection>
  );
};

export default Contact;
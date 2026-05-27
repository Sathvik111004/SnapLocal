/**
 * ContactUs Component
 * 
 * Renders the Customer Contact page containing the "Enter Your Details" form.
 * Connects directly to the MongoDB backend with full regex validations and 
 * triggers custom success/failure overlay modals.
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, AlertTriangle, Send } from 'lucide-react';
import Modal from '../components/Modal';

const API_URL = 'http://127.0.0.1:5001/api';

export default function ContactUs() {
  // Form fields state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Action status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clientError, setClientError] = useState(null);
  
  // Custom dialog modals states
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [modalIcon, setModalIcon] = useState(null);

  // Input changes handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setClientError(null); // Clear errors on keystroke
  };

  // Perform form validation and submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setClientError(null);

    const { name, email, phone, message } = formData;

    // 1. Basic empty field check
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setClientError('Please fill in all the form fields.');
      return;
    }

    // 2. Email format validation (Regex)
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email.trim())) {
      setClientError('Please enter a valid email address (e.g. user@example.com).');
      return;
    }

    // 3. Phone format validation (Regex)
    const phoneRegex = /^\+?[0-9\s\-()]{7,18}$/;
    if (!phoneRegex.test(phone.trim())) {
      setClientError('Please enter a valid phone number (at least 7 digits, symbols + - ( ) allowed).');
      return;
    }

    // 4. Length limits check
    if (name.length > 80) {
      setClientError('Name must not exceed 80 characters.');
      return;
    }
    if (message.length > 1000) {
      setClientError('Message must not exceed 1000 characters.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Send payload to backend
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Server rejected request.');
      }

      // Success sequence
      setModalTitle('Details Submitted');
      setModalMessage('Thank you! Your information has been successfully saved in our database. Our neighborhood coordinator will reach out to you shortly.');
      setModalIcon(CheckCircle2);
      setModalOpen(true);

      // Clear input fields
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

    } catch (err) {
      console.error('Submission failed:', err);
      // Trigger error details modal safely
      setModalTitle('Submission Failed');
      setModalMessage(err.message || 'We were unable to save your details due to a connection failure. Please try again.');
      setModalIcon(AlertTriangle);
      setModalOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Page Gradient Header Banner */}
      <section className="page-banner">
        <h1 className="page-title">Contact Us</h1>
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span style={{ color: '#fff' }}>Contact Us</span>
        </div>
      </section>

      {/* Main Form container */}
      <main className="contact-container">
        <div className="contact-form-card glass-card">
          <h2 className="contact-card-title">Enter Your Details</h2>

          {/* Local alert warning for client-side validation errors */}
          {clientError && (
            <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '12px 16px', borderRadius: '12px', color: '#f87171', fontSize: '13px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={15} />
              <span>{clientError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Full Name field */}
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                className="form-input" 
                placeholder="Enter Your Name"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                maxLength={85}
                required
              />
            </div>

            {/* Email Id field */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Id</label>
              <input 
                type="email" 
                id="email"
                name="email"
                className="form-input" 
                placeholder="Email Id"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                maxLength={105}
                required
              />
            </div>

            {/* Phone Number field */}
            <div className="form-group">
              <label htmlFor="phone" className="form-label">Phone Number</label>
              <input 
                type="tel" 
                id="phone"
                name="phone"
                className="form-input" 
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                disabled={isSubmitting}
                maxLength={25}
                required
              />
            </div>

            {/* Messages field */}
            <div className="form-group">
              <label htmlFor="message" className="form-label">Messages</label>
              <textarea 
                id="message"
                name="message"
                className="form-input form-textarea" 
                placeholder="Messages"
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                maxLength={1050}
                required
              />
            </div>

            {/* Submit button */}
            <button 
              type="submit" 
              className="submit-btn" 
              disabled={isSubmitting}
            >
              <Send size={15} style={{ marginRight: '8px', display: 'inline-block', verticalAlign: 'middle' }} />
              {isSubmitting ? 'Saving to Database...' : 'Submit'}
            </button>
          </form>
        </div>
      </main>

      {/* Success/Failure Custom Glassmorphic Modal */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        icon={modalIcon}
      >
        {modalMessage}
      </Modal>
    </div>
  );
}

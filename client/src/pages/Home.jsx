/**
 * Home Component (Landing Page)
 * 
 * Recreates the complete premium landing page using vanilla CSS.
 * Includes interactive carousels, responsive FAQ accordions, 
 * and a fully animated circular features layout.
 */
import React, { useState, useEffect } from 'react';
import { 
  Users, BarChart3, Briefcase, Bell, ShoppingBag, 
  Newspaper, HelpCircle, ArrowRight, ChevronLeft, ChevronRight, 
  MapPin, Heart, Percent, Calendar, Sparkles, MessageCircle, Info, Globe
} from 'lucide-react';
import PhoneMockup from '../components/PhoneMockup';
import Modal from '../components/Modal';

export default function Home() {
  // States for interactive modals
  const [activeModalFeature, setActiveModalFeature] = useState(null);
  
  // States for App Screens Carousel
  const [carouselIndex, setCarouselIndex] = useState(0);
  
  // States for FAQs Accordion (stores the open index)
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Auto slide effect for App Preview screens
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % 5);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Features data
  const features = [
    {
      id: 'groups',
      label: 'Local Groups & Pages',
      icon: Users,
      desc: 'Join neighborhood groups, coordinate community programs, connect with resident welfare associations (RWAs), or discuss hobbies with nearby friends.',
      pos: { top: '3%', left: '8%' }
    },
    {
      id: 'polls',
      label: 'Local Polls',
      icon: BarChart3,
      desc: 'Launch interactive local polls. Gather opinions on community issues, decide on neighborhood gathering venues, or aggregate feedback on public facilities.',
      pos: { top: '25%', left: '1%' }
    },
    {
      id: 'businesses',
      label: 'Local Businesses',
      icon: ShoppingBag,
      desc: 'Discover and support local neighborhood merchants, grocery shops, homegrown brands, and service professionals near you.',
      pos: { top: '48%', left: '1%' }
    },
    {
      id: 'connect',
      label: 'Connect With Neighbours',
      icon: Heart,
      desc: 'Build strong relationships. Meet your neighbors, coordinate lift shares, help in times of need, and strengthen localized trust.',
      pos: { top: '70%', left: '6%' }
    },
    {
      id: 'news',
      label: 'Local News',
      icon: Newspaper,
      desc: 'Access verified community reports and real-time announcements uploaded by local reporters and neighbors in your preferred language.',
      pos: { bottom: '2%', left: '18%' }
    },
    {
      id: 'events',
      label: 'Local Events',
      icon: Calendar,
      desc: 'Stay informed about festivals, music concerts, local fundraisers, blood donation drives, and clean-up programs in your area.',
      pos: { top: '3%', right: '8%' }
    },
    {
      id: 'coupons',
      label: 'Offers & Coupons',
      icon: Percent,
      desc: 'Claim exclusive vouchers and localized business deals, ensuring you support community merchants while saving money.',
      pos: { top: '25%', right: '1%' }
    },
    {
      id: 'jobs',
      label: 'Local Jobs',
      icon: Briefcase,
      desc: 'Browse employment, gig-work, and internship opportunities posted by small businesses and families right in your neighborhood.',
      pos: { top: '48%', right: '1%' }
    },
    {
      id: 'safety',
      label: 'Safety Updates',
      icon: Bell,
      desc: 'Publish and receive prompt safety alerts, road hazards, waterlogging warnings, or medical assistance needs immediately.',
      pos: { top: '70%', right: '6%' }
    },
    {
      id: 'buysell',
      label: 'Local Buy & Sell',
      icon: ShoppingBag,
      desc: 'An secure, local garage sale! Easily list used goods, books, or household furniture for sale to neighbors nearby.',
      pos: { bottom: '2%', right: '18%' }
    }
  ];

  // App screens preview forms data
  const appScreens = [
    {
      title: 'Buy & Sell',
      fields: (
        <>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Item Name</label>
            <input type="text" className="phone-ui-input" placeholder="e.g. Ergonomic Office Chair" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Price (₹)</label>
            <input type="text" className="phone-ui-input" placeholder="e.g. 2,500" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Category</label>
            <input type="text" className="phone-ui-input" placeholder="Furniture" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Condition</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <label><input type="radio" checked readOnly /> New</label>
              <label><input type="radio" disabled /> Used</label>
            </div>
          </div>
          <button className="phone-ui-btn">Post Advertisement</button>
        </>
      )
    },
    {
      title: 'Create Event',
      fields: (
        <>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Event Title</label>
            <input type="text" className="phone-ui-input" placeholder="e.g. Sunday Clean-up Drive" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Location</label>
            <input type="text" className="phone-ui-input" placeholder="Greenwood Colony Park" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Event Starts</label>
            <input type="text" className="phone-ui-input" placeholder="2026-05-31 08:00 AM" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Description</label>
            <textarea className="phone-ui-input" style={{ resize: 'none', height: '40px' }} placeholder="Join us to clear plastic..." readOnly></textarea>
          </div>
          <button className="phone-ui-btn">Schedule Event</button>
        </>
      )
    },
    {
      title: 'Create Poll',
      fields: (
        <>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Ask your Poll Question</label>
            <input type="text" className="phone-ui-input" placeholder="e.g. Install CCTV cameras in Main Gate?" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Options</label>
            <input type="text" className="phone-ui-input" style={{ marginBottom: '6px' }} placeholder="Option 1: Yes, immediately" readOnly />
            <input type="text" className="phone-ui-input" placeholder="Option 2: Needs further discussion" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Poll End Date</label>
            <input type="text" className="phone-ui-input" placeholder="Select Dates" readOnly />
          </div>
          <button className="phone-ui-btn">Launch Poll</button>
        </>
      )
    },
    {
      title: 'Question Board',
      fields: (
        <>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Ask your Question</label>
            <input type="text" className="phone-ui-input" placeholder="e.g. Any trusted pediatrician near Sector 4?" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Location (Map Area)</label>
            <div style={{ background: '#1e293b', height: '60px', borderRadius: '6px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={14} style={{ color: '#ec4899', marginRight: '6px' }} />
              <span>Visakhapatnam</span>
            </div>
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Post Radius Preference</label>
            <input type="text" className="phone-ui-input" placeholder="Within 2 Kilometers" readOnly />
          </div>
          <button className="phone-ui-btn">Broadcast Question</button>
        </>
      )
    },
    {
      title: 'Suggestion Panel',
      fields: (
        <>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Ask for Suggestion</label>
            <input type="text" className="phone-ui-input" placeholder="e.g. Recommend best local organic nursery" readOnly />
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Location (Map Area)</label>
            <div style={{ background: '#1e293b', height: '60px', borderRadius: '6px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={14} style={{ color: '#ec4899', marginRight: '6px' }} />
              <span>Visakhapatnam</span>
            </div>
          </div>
          <div className="phone-ui-form-group">
            <label className="phone-ui-label">Post Radius Preference</label>
            <input type="text" className="phone-ui-input" placeholder="Within 5 Kilometers" readOnly />
          </div>
          <button className="phone-ui-btn">Broadcast Suggestion</button>
        </>
      )
    }
  ];

  // FAQ items data
  const faqs = [
    {
      q: 'Is my personal information safe on Snaplocal?',
      a: 'Snaplocal takes user privacy and security seriously. The platform employs encryption protocols and strict local permission policies to protect your personal details and location history.'
    },
    {
      q: 'What languages is Snaplocal available in?',
      a: 'Snaplocal is designed to connect Indian communities and supports major regional languages including English, Hindi, Telugu, Tamil, Kannada, and Malayalam. You can toggle your preferred language at any time.'
    },
    {
      q: 'Can I post about my business on Snaplocal?',
      a: 'Absolutely! Snaplocal supports local businesses and self-employed professionals. You can share special offers, update lists, and chat with customers directly from your neighborhood.'
    },
    {
      q: 'Is Snaplocal available in my area?',
      a: 'Snaplocal is scaling across communities throughout India. When you download the app and enable geolocation, the app automatically maps you to your nearest neighborhood cluster.'
    },
    {
      q: 'How does Snaplocal prevent spam on its platform?',
      a: 'We use verified profiles, local reporter roles, and a community flagging system. Our AI-driven relevance engine also filters promotional material out of public news channels.'
    },
    {
      q: 'Is Snaplocal free to use?',
      a: 'Yes, Snaplocal is completely free to download and use for all community interaction, local inquiries, and public safety updates.'
    }
  ];

  return (
    <div>
      {/* 1. Hero Section */}
      <header className="hero-section">
        <div className="hero-grid">
          {/* Hero Left Content */}
          <div className="hero-content">
            <div className="hero-tag">
              <Sparkles size={13} style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
              Hyper-Local Network
            </div>
            <h1 className="hero-title">
              New Way to connect<br />
              with your <span>Neighbourhood</span>
            </h1>
            <p className="hero-subtitle">
              Your Hyper-Local Neighbourhood Social Platform: Connecting You Locally, Sharing Socially. Build a stronger, safer, and closer community in just one click.
            </p>
            {/* Play store / App Store Badges */}
            <div className="hero-badges-row">
              <button className="app-badge-btn" onClick={() => window.open('https://play.google.com')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 3.23v17.54c0 .54.45.98 1 .98.19 0 .37-.06.53-.16l12.8-8.77c.38-.26.47-.78.21-1.16-.06-.09-.13-.16-.21-.21L6.53 3.39c-.47-.32-1.11-.2-1.43.27-.06.1-.1.21-.1.33z" />
                </svg>
                <div style={{ textAlign: 'left' }}>
                  <div className="badge-sub">GET IT ON</div>
                  <div className="badge-main">Google Play</div>
                </div>
              </button>
              <button className="app-badge-btn" onClick={() => window.open('https://apple.com/app-store')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94 1.07.08 2.16-.52 2.81-1.33z" />
                </svg>
                <div style={{ textAlign: 'left' }}>
                  <div className="badge-sub">Download on the</div>
                  <div className="badge-main">App Store</div>
                </div>
              </button>
            </div>
          </div>

          {/* Hero Right CSS Phone Mockup with floating neighborhood portraits */}
          <div className="phone-mockup-wrapper">
            {/* CSS Floating neighbor rings */}
            <div className="floating-circle circle-p1">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60" alt="Neighbor 1" />
            </div>
            <div className="floating-circle circle-p2">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60" alt="Neighbor 2" />
            </div>
            <div className="floating-circle circle-p3">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" alt="Neighbor 3" />
            </div>
            <div className="floating-circle circle-p4">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60" alt="Neighbor 4" />
            </div>
            <div className="floating-circle circle-p5">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60" alt="Neighbor 5" />
            </div>

            <PhoneMockup>
              {/* Inner phone rendering screen */}
              <div style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                  <MapPin size={20} style={{ color: '#ec4899' }} />
                  <div>
                    <h5 style={{ fontSize: '12px', fontWeight: '700' }}>SnapLocal App</h5>
                    <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.4)' }}>RWA Sector 5, Vizag</span>
                  </div>
                </div>

                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
                  <div className="modal-icon-circle" style={{ margin: 0, width: '48px', height: '48px' }}>
                    <Sparkles size={20} />
                  </div>
                  <h4 style={{ fontSize: '16px', fontWeight: '800' }}>Explore Your Neighborhood</h4>
                  <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', padding: '0 10px' }}>
                    Connect with neighbors, discover jobs, exchange listings, and get safety alerts right from your doorstep.
                  </p>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#ec4899', fontWeight: '700', marginBottom: '4px' }}>
                    <span>Active Alert</span>
                    <span>Just now</span>
                  </div>
                  <p style={{ fontSize: '9px', color: '#fff' }}>Road waterlogged near Gate 3. Avoid cars.</p>
                </div>
              </div>
            </PhoneMockup>
          </div>
        </div>
      </header>

      {/* 2. Circular Feature Explorer Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Explore Your Neighborhood in <span>One Click</span></h2>
          <p className="section-subtitle">
            With Snaplocal, staying connected to your neighborhood is easy, no matter where you are. Whether you're new in town or miles away, our platform keeps you in touch with your neighbors digitally, like never before.
          </p>
        </div>

        {/* Circular Layout Container */}
        <div className="circular-explorer-container">
          {/* Dotted Connections SVG */}
          <svg className="circular-line-svg" viewBox="0 0 900 680">
            {/* Center: cx=450, cy=340 */}
            {/* Dotted orbits */}
            <circle cx="450" cy="340" r="280" fill="none" stroke="rgba(168, 85, 247, 0.15)" strokeWidth="2" strokeDasharray="6 8" />
            <circle cx="450" cy="340" r="180" fill="none" stroke="rgba(236, 72, 153, 0.1)" strokeWidth="2" strokeDasharray="4 6" />
          </svg>

          {/* Center Phone Mock */}
          <div className="circular-center-phone">
            <PhoneMockup>
              <div style={{ padding: '20px 14px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', fontSize: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '700', color: '#ec4899' }}>SnapLocal</span>
                  <BarChart3 size={12} />
                </div>
                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', fontWeight: 'bold', marginBottom: '2px' }}>
                      <span>Neighborhood Poll</span>
                      <span style={{ color: '#ec4899' }}>3d left</span>
                    </div>
                    <p style={{ fontSize: '8px' }}>Should we organize a Sunday market?</p>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', fontWeight: 'bold', marginBottom: '2px' }}>
                      <span>Local Garage Sale</span>
                      <span style={{ color: '#22c55e' }}>₹1,200</span>
                    </div>
                    <p style={{ fontSize: '8px' }}>Selling study table in good condition.</p>
                  </div>
                </div>
                <button className="phone-ui-btn" style={{ padding: '6px', fontSize: '9px' }}>Explore Nearby</button>
              </div>
            </PhoneMockup>
          </div>

          {/* Absolute Positioned Circular Feature Nodes (Desktop) / CSS grid fallback in media queries */}
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.id} 
                className="feature-node" 
                style={feature.pos} 
                onClick={() => setActiveModalFeature(feature)}
              >
                <div className="node-icon-wrapper">
                  <Icon size={20} />
                </div>
                <span className="node-label">{feature.label}</span>
              </div>
            );
          })}
        </div>

        {/* Mobile View Flat Node Grid (Rendered if CSS grids active) */}
        <div className="features-grid-mobile" style={{ display: 'none', margin: '0 auto' }}>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.id} 
                className="feature-node" 
                onClick={() => setActiveModalFeature(feature)}
              >
                <div className="node-icon-wrapper">
                  <Icon size={20} />
                </div>
                <span className="node-label">{feature.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. App Screens Carousel Section */}
      <section className="app-preview-section">
        <div className="section-header">
          <h2 className="section-title">Find Nearby, Explore Locally, <span>Connect Easily</span></h2>
          <p className="section-subtitle">
            Have a look at what's Inside the App. Seamless screens configured to gather, share, and resolve community activities instantly.
          </p>
        </div>

        {/* Carousel Sliders */}
        <div className="carousel-viewport">
          <div 
            className="carousel-track" 
            style={{ 
              transform: `translateX(-${carouselIndex * 20}%)`,
              // We translate the tracks based on dynamic carousel state index
            }}
          >
            {appScreens.map((screen, idx) => (
              <div key={idx} className="carousel-slide">
                <div className="phone-ui-preview glass-card">
                  <div className="phone-ui-header">
                    <span className="phone-ui-title">{screen.title}</span>
                    <Globe size={11} style={{ color: 'rgba(255,255,255,0.2)' }} />
                  </div>
                  {screen.fields}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots indicators */}
        <div className="carousel-dots">
          {appScreens.map((_, idx) => (
            <div 
              key={idx} 
              className={`dot ${carouselIndex === idx ? 'active' : ''}`}
              onClick={() => setCarouselIndex(idx)}
            />
          ))}
        </div>
      </section>

      {/* 4. Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">Real Users, <span>Real Connections</span></h2>
          <p className="section-subtitle">What Our Users Say About SnapLocal</p>
        </div>

        <div className="testimonials-carousel-container">
          <div className="testimonials-grid">
            {/* Testimonial Card 1: Shilpa R */}
            <div className="testimonial-card glass-card">
              <p className="testimonial-quote">
                "Snaplocal is super helpful for finding great deals and services nearby. I especially love how easy it is to buy and sell stuff on the platform!"
              </p>
              <div className="testimonial-user">
                <div className="user-avatar">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60" alt="Shilpa R" />
                </div>
                <div className="user-info">
                  <h4>Shilpa R</h4>
                  <p>Mumbai, India</p>
                </div>
              </div>
            </div>

            {/* Testimonial Card 2: Charitha R */}
            <div className="testimonial-card glass-card">
              <p className="testimonial-quote">
                "Snaplocal transformed my passion for sarees into a successful boutique business from home. Connecting with local customers has never been easier. Thanks to Snaplocal, I've expanded my reach and grown my business beyond imagination."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" alt="Charitha R" />
                </div>
                <div className="user-info">
                  <h4>Charitha R</h4>
                  <p>Bangalore, India</p>
                </div>
              </div>
            </div>

            {/* Testimonial Card 3: Ashok P */}
            <div className="testimonial-card glass-card">
              <p className="testimonial-quote">
                "Living in the USA, with Snaplocal, I never miss any updates. This app is my bridge to staying connected with my neighborhood back home."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar">
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60" alt="Ashok P" />
                </div>
                <div className="user-info">
                  <h4>Ashok P</h4>
                  <p>USA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Download CTA segment */}
      <section className="download-cta-section">
        <div className="download-cta-card glass-card">
          <div className="cta-glow-background" />
          <h2 className="section-title">Neighbourhood Connections in <span>One Click</span></h2>
          <p style={{ color: 'rgba(236,72,153,0.85)', fontWeight: '600', fontSize: '14px' }}>
            Download SnapLocal for Instant Community Access! Right from Your Doorstep.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '560px', margin: '0 auto 10px auto' }}>
            What are you waiting for? Download SnapLocal now and enjoy a stronger, safer, and more connected neighbourhood.
          </p>
          <div className="hero-badges-row">
            <button className="app-badge-btn" onClick={() => window.open('https://play.google.com')}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 3.23v17.54c0 .54.45.98 1 .98.19 0 .37-.06.53-.16l12.8-8.77c.38-.26.47-.78.21-1.16-.06-.09-.13-.16-.21-.21L6.53 3.39c-.47-.32-1.11-.2-1.43.27-.06.1-.1.21-.1.33z" />
              </svg>
              <div style={{ textAlign: 'left' }}>
                <div className="badge-sub">GET IT ON</div>
                <div className="badge-main">Google Play</div>
              </div>
            </button>
            <button className="app-badge-btn" onClick={() => window.open('https://apple.com/app-store')}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94 1.07.08 2.16-.52 2.81-1.33z" />
              </svg>
              <div style={{ textAlign: 'left' }}>
                <div className="badge-sub">Download on the</div>
                <div className="badge-main">App Store</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="faq-section">
        <div className="faq-grid">
          {/* FAQ Mascot Left */}
          <div className="faq-mascot-container">
            <div className="mascot-image-wrapper">
              <HelpCircle size={100} className="lightbulb-svg" />
              <svg className="thinking-man-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '800', marginTop: '20px', textAlign: 'center' }}>
              Frequently Asked Questions
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', marginTop: '6px' }}>
              Still have doubts? Reach out to support.
            </p>
          </div>

          {/* Accordion FAQ Right */}
          <div className="faq-accordion-list">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`faq-accordion-item ${openFaqIndex === idx ? 'open' : ''}`}
              >
                <button 
                  className="faq-question-btn" 
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronRight size={18} />
                </button>
                <div className="faq-answer-panel">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable modal popup to explain node feature on click */}
      <Modal 
        isOpen={activeModalFeature !== null} 
        onClose={() => setActiveModalFeature(null)}
        title={activeModalFeature?.label}
        icon={activeModalFeature?.icon}
      >
        <p style={{ marginBottom: '14px', fontSize: '14px', lineHeight: '1.6' }}>
          {activeModalFeature?.desc}
        </p>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', fontSize: '12px', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ec4899', fontWeight: '600', marginBottom: '4px' }}>
            <Info size={14} />
            <span>How it works inside the app:</span>
          </div>
          Our Hyperlocal Relevance Engine dynamically routes announcements based on your GPS boundaries, so you only see what is relevant to your exact street and neighborhood sector.
        </div>
      </Modal>
    </div>
  );
}

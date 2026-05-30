import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      role: 'VP of Payments',
      company: 'Fintech Alliance',
      text: 'N7 core banking solution completely revitalized our transaction speeds. We went from handling 500 transactions per second to over 10,000 without a single database hiccup. Highly recommended for enterprise scaling.',
      rating: 5
    },
    {
      id: 2,
      name: 'Marcus Vance',
      role: 'Chief Risk Officer',
      company: 'Legacy Trust',
      text: 'The compliance audit log features provided by N7 are unmatched. Every ledger alteration is cryptographically signed and auditable in real-time, cutting our audit preparation times by 85%.',
      rating: 5
    },
    {
      id: 3,
      name: 'Elena Rostova',
      role: 'Lead Systems Architect',
      company: 'Omni Retail Group',
      text: 'The API-first architecture of N7 made integration extremely simple. Our developer team deployed cards integration and sub-ledger setups within two sprint cycles. Extremely clean documentation.',
      rating: 5
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-root" id="testimonials">
      <div className="glow-spot" style={{ bottom: '-5%', left: '10%', opacity: 0.5 }}></div>
      
      <div className="container testimonials-container">
        <div className="testimonials-left">
          <div className="section-tag">TESTIMONIALS</div>
          <h2 className="section-title">
            What our <br />
            <span className="gradient-text">clients say</span>
          </h2>
          <p className="section-subtitle">
            Discover why global fintech innovators, enterprise retail groups, and modern neo-banks trust N7 to power their financial infrastructure.
          </p>

          <div className="testimonial-controls">
            <button className="control-btn" onClick={handlePrev} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <button className="control-btn" onClick={handleNext} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="testimonials-right">
          <div className="testimonial-card glass-card">
            <Quote className="quote-icon" size={48} />
            
            <div className="rating-stars">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" stroke="none" />
              ))}
            </div>

            <p className="testimonial-text">
              "{testimonials[activeIndex].text}"
            </p>

            <div className="testimonial-author">
              <div className="author-avatar">
                {testimonials[activeIndex].name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="author-info">
                <h4 className="author-name">{testimonials[activeIndex].name}</h4>
                <div className="author-role">
                  {testimonials[activeIndex].role} at <span className="author-company">{testimonials[activeIndex].company}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .testimonials-root {
          padding: 100px 0;
          border-bottom: 1px solid var(--border-color);
          position: relative;
        }

        .testimonials-container {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 64px;
          align-items: center;
        }

        .testimonials-left {
          text-align: left;
        }

        .testimonial-controls {
          display: flex;
          gap: 12px;
          margin-top: 32px;
        }

        .control-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .control-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.2);
          transform: scale(1.05);
        }

        /* Testimonial Card Styling */
        .testimonials-right {
          display: flex;
          justify-content: center;
        }

        .testimonial-card {
          width: 100%;
          max-width: 540px;
          background: rgba(16, 18, 22, 0.75);
          position: relative;
          padding: 44px;
          text-align: left;
          min-height: 320px;
          display: flex;
          flex-direction: column;
        }

        .quote-icon {
          color: rgba(0, 242, 254, 0.08);
          position: absolute;
          top: 36px;
          right: 36px;
        }

        .rating-stars {
          display: flex;
          color: #fbbf24;
          gap: 4px;
          margin-bottom: 24px;
        }

        .testimonial-text {
          font-size: 17px;
          line-height: 1.6;
          color: var(--text-primary);
          font-style: italic;
          margin-bottom: 32px;
          flex: 1;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 24px;
        }

        .author-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--gradient-primary);
          color: var(--bg-primary);
          font-weight: 700;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .author-name {
          font-family: var(--font-heading);
          font-size: 16px;
          font-weight: 700;
        }

        .author-role {
          font-size: 12px;
          color: var(--text-secondary);
          margin-top: 2px;
        }

        .author-company {
          font-weight: 600;
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .testimonials-container {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          
          .testimonial-controls {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

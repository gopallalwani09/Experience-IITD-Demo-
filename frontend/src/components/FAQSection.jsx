import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { categorizedFaqData } from '../constants/data';

// --- Clean, Full-Width Accordion Item with Smooth Auto-Height ---
const FaqItem = ({ item, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  // Standard scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.disconnect(); };
  }, []);

  return (
    <div ref={ref} className={`faq-clean-row ${isVisible ? 'is-visible' : ''}`}>
      <div 
        className="faq-clean-card" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="faq-clean-badge">Question {index + 1 < 10 ? `0${index + 1}` : index + 1}</div>
        
        <h3 className="faq-clean-question">
          <span style={{ paddingRight: '20px' }}>{item.question}</span>
          
          {/* Framer Motion smoothly handles the rotation */}
          <motion.span 
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ 
              display: 'inline-block',
              fontSize: '1.5rem', 
              fontWeight: '300',
              color: '#48aeb1'
            }}
          >
            +
          </motion.span>
        </h3>
        
        {/* The Magic Fix: AnimatePresence allows height: "auto" to be animated */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div 
              className="faq-clean-answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }} // Super smooth custom easing
              style={{ overflow: 'hidden' }}
            >
              <div style={{ paddingTop: '0.5rem' }}>
                <div className="faq-clean-divider"></div>
                <p>{item.answer}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ... keep your existing export default function FAQSection() { ... } below this
export default function FAQSection() {
  const [selectedCategory, setSelectedCategory] = useState(categorizedFaqData[0].categoryId);

  const currentCategoryData = categorizedFaqData.find(
    (cat) => cat.categoryId === selectedCategory
  ) || categorizedFaqData[0];

  const categoryTags = {
    'academics': ['Branch Realities', 'Academic Flexibility & Choices', 'Research & Academic Pathways', 'Grading, Workload & Reality'],
    'placements-careers': ['Core Engineering vs Tech', 'Internships & PPOs', 'Startup Culture', 'Higher Education'],
    'campus-life': ['Hostel & Mess life', 'The Delhi advantage', 'Campus Facilities', 'Fests & Events'],
    'clubs': ['Cultural Clubs', 'Technical Societies', 'Sports & Athletics', 'Leadership Roles'],
    'admission': ['Prep Strategy', 'Branch Selection', 'Counseling Guide', 'Financial Aid']
  };

  const tags = categoryTags[selectedCategory] || [];

  const scrollToFAQTop = () => {
    const faqElement = document.getElementById('FAQ');
    if (faqElement) {
      faqElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="timeline-faq-section" id="FAQ">
      <div className="timeline-bg-glow glow-top"></div>
      <div className="timeline-bg-glow glow-bottom"></div>

      <div className="timeline-faq-container">
        <div className="timeline-header">
          <h2>Got Questions?</h2>
          <p>We've got answers</p>
          <a href="https://forms.gle/vevhy1D2NsBWunqm8" target="_blank" rel="noopener noreferrer">
            <button className="timeline-cta-btn">Ask Your Question</button>
          </a>
        </div>

        <div className="timeline-categories-wrapper">
          <div className="timeline-categories">
            {categorizedFaqData.map((category) => (
              <button
                key={category.categoryId}
                className={`timeline-cat-pill ${selectedCategory === category.categoryId ? 'active' : 'inactive'}`}
                onClick={() => setSelectedCategory(category.categoryId)}
              >
                {category.categoryTitle}
              </button>
            ))}
          </div>
          
          <div className="timeline-sub-tags">
            {tags.map((tag, index) => (
              <div key={index} className="timeline-tag-pill">
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* This is the new, single-column container */}
        <div className="faq-clean-track" key={selectedCategory}>
          {currentCategoryData.items.map((item, index) => (
            <FaqItem key={item.id} item={item} index={index} />
          ))}
        </div>

        <div className="timeline-footer-action">
          <p>Couldn't find what you were looking for?</p>
          <a href="https://forms.gle/vevhy1D2NsBWunqm8" target="_blank" rel="noopener noreferrer" className="ask-directly">
            Ask us directly →
          </a>
          
          <button className="faq-local-top-btn" onClick={scrollToFAQTop}>
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
            Back to top of FAQ
          </button>
        </div>
      </div>
    </section>
  );
}
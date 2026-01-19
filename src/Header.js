import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [dropdowns, setDropdowns] = useState({
    product: false,
    solution: false,
    resource: false,
    pricing: false,
    sanjay: false,
  });

  const toggleDropdown = (menu) => {
    setDropdowns(prev => {
      const newState = { product: false, solution: false, resource: false, pricing: false, sanjay: false };
      newState[menu] = !prev[menu];
      return newState;
    });
  };

  return (
    <header className="header">
      <nav className="nav">
        <ul className="nav-list">
          <li className="nav-item">
            <button className="nav-link" onClick={() => toggleDropdown('product')}>
              Product <span className="dropdown-icon">▼</span>
            </button>
            {dropdowns.product && (
              <div className="dropdown mega-dropdown">
                <div className="mega-column">
                  <h4>Features</h4>
                  <a href="#editor">Website Editor</a>
                  <a href="#hosting">Hosting</a>
                  <a href="#domains">Domains</a>
                </div>
                <div className="mega-column">
                  <h4>Tools</h4>
                  <a href="#seo">SEO</a>
                  <a href="#marketing">Marketing</a>
                  <a href="#analytics">Analytics</a>
                </div>
                <div className="mega-column">
                  <h4>Apps</h4>
                  <a href="#store">Online Store</a>
                  <a href="#bookings">Bookings</a>
                  <a href="#events">Events</a>
                </div>
              </div>
            )}
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => toggleDropdown('solution')}>
              Solution <span className="dropdown-icon">▼</span>
            </button>
            {dropdowns.solution && (
              <div className="dropdown mega-dropdown">
                <div className="mega-column">
                  <h4>Business Solutions</h4>
                  <a href="#small-business">Small Business</a>
                  <a href="#enterprise">Enterprise</a>
                  <a href="#freelancers">Freelancers</a>
                </div>
                <div className="mega-column">
                  <h4>Creative Solutions</h4>
                  <a href="#designers">Designers</a>
                  <a href="#photographers">Photographers</a>
                  <a href="#artists">Artists</a>
                </div>
                <div className="mega-column">
                  <h4>Industry Solutions</h4>
                  <a href="#restaurants">Restaurants</a>
                  <a href="#events">Events</a>
                  <a href="#music">Music</a>
                </div>
              </div>
            )}
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => toggleDropdown('resource')}>
              Resource <span className="dropdown-icon">▼</span>
            </button>
            {dropdowns.resource && (
              <div className="dropdown mega-dropdown">
                <div className="mega-column">
                  <h4>Help & Support</h4>
                  <a href="#help">Help Center</a>
                  <a href="#tutorials">Tutorials</a>
                  <a href="#faq">FAQ</a>
                </div>
                <div className="mega-column">
                  <h4>Community</h4>
                  <a href="#forum">Forum</a>
                  <a href="#blog">Blog</a>
                  <a href="#events">Events</a>
                </div>
                <div className="mega-column">
                  <h4>Tools</h4>
                  <a href="#seo">SEO Tools</a>
                  <a href="#analytics">Analytics</a>
                  <a href="#apps">Apps</a>
                </div>
              </div>
            )}
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => toggleDropdown('pricing')}>
              Pricing <span className="dropdown-icon">▼</span>
            </button>
            {dropdowns.pricing && (
              <div className="dropdown mega-dropdown">
                <div className="mega-column">
                  <h4>Website Plans</h4>
                  <a href="#connect">Connect Domain</a>
                  <a href="#combo">Combo</a>
                  <a href="#unlimited">Unlimited</a>
                  <a href="#vip">VIP</a>
                </div>
                <div className="mega-column">
                  <h4>Business Plans</h4>
                  <a href="#business-basic">Business Basic</a>
                  <a href="#business-unlimited">Business Unlimited</a>
                  <a href="#business-vip">Business VIP</a>
                </div>
                <div className="mega-column">
                  <h4>Compare Plans</h4>
                  <a href="#compare">All Plans</a>
                  <a href="#features">Features</a>
                  <a href="#support">Support</a>
                </div>
              </div>
            )}
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => toggleDropdown('sanjay')}>
              Sanjay Products <span className="dropdown-icon">▼</span>
            </button>
            {dropdowns.sanjay && (
              <div className="dropdown mega-dropdown">
                <div className="mega-column">
                  <h4>Web Development</h4>
                  <a href="#react-apps">React Applications</a>
                  <a href="#node-backend">Node.js Backend</a>
                  <a href="#full-stack">Full Stack Solutions</a>
                </div>
                <div className="mega-column">
                  <h4>Design Services</h4>
                  <a href="#ui-ux">UI/UX Design</a>
                  <a href="#branding">Branding</a>
                  <a href="#graphics">Graphics Design</a>
                </div>
                <div className="mega-column">
                  <h4>Consulting</h4>
                  <a href="#tech-consult">Tech Consulting</a>
                  <a href="#project-mgmt">Project Management</a>
                  <a href="#training">Training</a>
                </div>
              </div>
            )}
          </li>
        </ul>
      </nav>
      <div className="logo">Sanjay Web Builder</div>
    </header>
  );
};

export default Header;
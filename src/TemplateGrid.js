import React from 'react';
import './TemplateGrid.css';

const TemplateGrid = () => {
  const templates = [
    { id: 1, title: 'Business Template 1', description: 'Professional business website template', image: 'https://via.placeholder.com/300x200' },
    { id: 2, title: 'Online Store Template', description: 'E-commerce ready template', image: 'https://via.placeholder.com/300x200' },
    { id: 3, title: 'Portfolio Template', description: 'Showcase your work beautifully', image: 'https://via.placeholder.com/300x200' },
    { id: 4, title: 'Blog Template', description: 'Perfect for bloggers and writers', image: 'https://via.placeholder.com/300x200' },
    { id: 5, title: 'Photography Template', description: 'Display your photos elegantly', image: 'https://via.placeholder.com/300x200' },
    { id: 6, title: 'Restaurant Template', description: 'Attract more customers', image: 'https://via.placeholder.com/300x200' },
    { id: 7, title: 'Events Template', description: 'Plan and promote events', image: 'https://via.placeholder.com/300x200' },
    { id: 8, title: 'Music Template', description: 'For musicians and bands', image: 'https://via.placeholder.com/300x200' },
  ];

  return (
    <section className="template-grid">
      <div className="grid-container">
        {templates.map(template => (
          <div key={template.id} className="template-card">
            <img src={template.image} alt={template.title} className="template-image" />
            <div className="template-content">
              <h3>{template.title}</h3>
              <p>{template.description}</p>
              <button className="template-button">Use Template</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TemplateGrid;
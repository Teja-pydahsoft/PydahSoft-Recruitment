import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import PublicNavbar from './PublicNavbar';
import ChatButton from './ChatButton';
import './CareersPage.css';

const CareersPage = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchForms = async () => {
      try {
        const response = await api.get('/forms/public/active');
        setForms(response.data?.forms || []);
      } catch (err) {
        setError('Unable to load current openings. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchForms();
  }, []);

  // Use forms directly
  const allForms = forms;

  // Sample job data structure - you can replace this with actual form data
  const getJobRequirements = (form) => {
    // If form has requirements, use them
    if (form.requirements && Array.isArray(form.requirements.qualifications)) {
      return form.requirements.qualifications;
    }
    
    // Default requirements based on job title
    const title = (form.title || form.position || '').toLowerCase();
    if (title.includes('flutter') || title.includes('developer')) {
      return [
        '2+ years of experience in Flutter development',
        'Strong knowledge of Dart programming',
        'Experience with state management solutions',
        'Understanding of Restful APIs and integration'
      ];
    } else if (title.includes('marketing') || title.includes('digital')) {
      return [
        '1+ years of experience in digital marketing',
        'Proficiency in SEO and SEM',
        'Experience with social media marketing',
        'Knowledge of analytics tools'
      ];
    }
    
    // Generic requirements
    return [
      'Relevant experience in the field',
      'Strong communication skills',
      'Ability to work in a team environment',
      'Commitment to professional growth'
    ];
  };

  // Sample jobs for demonstration if no forms are available
  const sampleJobs = [
    {
      id: 'sample-1',
      title: 'Flutter Developer',
      requirements: [
        '2+ years of experience in Flutter development',
        'Strong knowledge of Dart programming',
        'Experience with state management solutions',
        'Understanding of Restful APIs and integration'
      ]
    },
    {
      id: 'sample-2',
      title: 'Digital Marketing Executive',
      requirements: [
        '1+ years of experience in digital marketing',
        'Proficiency in SEO and SEM',
        'Experience with social media marketing',
        'Knowledge of analytics tools'
      ]
    }
  ];

  const displayJobs = allForms.length > 0 
    ? allForms.slice(0, 2).map(form => ({
        id: form.id || form._id,
        title: form.title || form.position || 'Position',
        requirements: getJobRequirements(form),
        uniqueLink: form.uniqueLink
      }))
    : sampleJobs;

  return (
    <div className="vacancies-page">
      <PublicNavbar />
      <div className="vacancies-container">
        <div className="vacancies-header">
          <h1 className="vacancies-title">
            Join Our <span className="vacancies-title-highlight">Team</span>
          </h1>
          <p className="vacancies-subtitle">
            Be part of our innovative team and help shape the future of technology
          </p>
        </div>

        {loading && (
          <div className="vacancies-loading">
            <p>Loading opportunities...</p>
          </div>
        )}

        {!loading && error && (
          <div className="vacancies-error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="vacancies-job-grid">
            {displayJobs.map((job) => (
              <div key={job.id} className="vacancies-job-card">
                <div className="vacancies-job-header">
                  <h2 className="vacancies-job-title">{job.title}</h2>
                  <span className="vacancies-job-badge">Full-time</span>
                </div>
                <ul className="vacancies-job-requirements">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="vacancies-job-requirement">
                      <svg 
                        className="vacancies-checkmark" 
                        width="20" 
                        height="20" 
                        viewBox="0 0 20 20" 
                        fill="none"
                      >
                        <path 
                          d="M16.6667 5L7.50004 14.1667L3.33337 10" 
                          stroke="#16a34a" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
                {job.uniqueLink && (
                  <div className="vacancies-job-actions">
                    <Link 
                      to={`/form/${job.uniqueLink}`} 
                      className="vacancies-apply-button"
                    >
                      Apply Now
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && !error && allForms.length === 0 && displayJobs.length === 0 && (
          <div className="vacancies-empty">
            <p>No positions available at the moment. Please check back soon.</p>
          </div>
        )}
      </div>
      <ChatButton />
    </div>
  );
};

export default CareersPage;

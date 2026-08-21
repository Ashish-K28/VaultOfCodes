import { useCallback, useEffect, useState } from 'react';
import { fetchOpportunities } from '../services/sheetService';

export const demoOpportunities = [
  { id: 'VOC-001', title: 'Full Stack Web Developer Intern', type: 'Internship', department: 'Engineering', location: 'Remote', mode: 'Remote', experience: 'Fresher', duration: '3 Months', skills: 'React, Node.js, Tailwind CSS', description: 'Assist in building scalable web dashboards and API services.', deadline: '2026-12-31', applyLink: 'https://forms.google.com', status: 'Active', featured: true, createdAt: '2026-08-01' },
  { id: 'VOC-002', title: 'Junior Python/Django Engineer', type: 'Job', department: 'Backend Development', location: 'New Delhi', mode: 'Hybrid', experience: '0-1 Years', duration: 'Full Time', skills: 'Python, Django, PostgreSQL, Docker', description: 'Design and maintain microservices for cohort learning platforms.', deadline: '2026-11-30', applyLink: 'https://forms.google.com', status: 'Active', featured: false, createdAt: '2026-08-10' },
  { id: 'VOC-004', title: 'Developer Experience Associate', type: 'Job', department: 'Community', location: 'Remote', mode: 'Remote', experience: '1-2 Years', duration: 'Full Time', skills: 'Documentation, GitHub, Community', description: 'Make technical learning smoother for every builder in our network.', deadline: '2026-10-15', applyLink: 'https://forms.google.com', status: 'Active', featured: false, createdAt: '2026-08-16' },
];

export function useOpportunities(endpointUrl) {
  const [data, setData] = useState(endpointUrl ? [] : demoOpportunities);
  const [loading, setLoading] = useState(Boolean(endpointUrl));
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    if (!endpointUrl) {
      setData(demoOpportunities);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      setData(await fetchOpportunities(endpointUrl));
    } catch (err) {
      setError(err.message || 'Unable to load current opportunities.');
    } finally {
      setLoading(false);
    }
  }, [endpointUrl]);

  useEffect(() => { loadData(); }, [loadData]);
  return { data, loading, error, refetch: loadData, isDemo: !endpointUrl };
}

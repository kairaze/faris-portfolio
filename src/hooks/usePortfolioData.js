import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  experiences as fallbackExperiences,
  projects as fallbackProjects,
  skills as fallbackSkills,
  education as fallbackEducation,
  timeline as fallbackTimeline,
} from '../data/portfolioData';

function mapProjectRow(row) {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle || '',
    category: row.category || 'Web Development',
    description: row.description,
    longDescription: row.long_description || row.description,
    techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    features: Array.isArray(row.features) ? row.features : [],
    demoUrl: row.demo_url || null,
    repoUrl: row.repo_url || null,
    featured: Boolean(row.featured),
    highlight: row.highlight || '',
  };
}

export function usePortfolioData() {
  const [data, setData] = useState({
    experiences: fallbackExperiences,
    projects: fallbackProjects,
    skills: fallbackSkills,
    education: fallbackEducation,
    timeline: fallbackTimeline,
  });
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);
  const [source, setSource] = useState(isSupabaseConfigured ? 'supabase' : 'local');

  const fetchAll = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      setSource('local');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [expRes, projRes, skillRes, eduRes, timeRes] = await Promise.all([
        supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
        supabase.from('projects').select('*').order('sort_order', { ascending: true }),
        supabase.from('skills').select('*').order('sort_order', { ascending: true }),
        supabase.from('education').select('*').order('id', { ascending: true }),
        supabase.from('timeline').select('*').order('sort_order', { ascending: true }),
      ]);

      const firstError = expRes.error || projRes.error || skillRes.error || eduRes.error || timeRes.error;
      if (firstError) throw firstError;

      setData({
        experiences: expRes.data?.length ? expRes.data : fallbackExperiences,
        projects: projRes.data?.length ? projRes.data.map(mapProjectRow) : fallbackProjects,
        skills: skillRes.data?.length ? skillRes.data : fallbackSkills,
        education: eduRes.data?.length ? eduRes.data : fallbackEducation,
        timeline: timeRes.data?.length ? timeRes.data : fallbackTimeline,
      });
      setSource('supabase');
    } catch (err) {
      setError(err.message || 'Failed to load data from Supabase. Using local fallback.');
      setSource('local');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return {
    ...data,
    loading,
    error,
    source,
    isSupabaseConfigured,
    refetch: fetchAll,
  };
}

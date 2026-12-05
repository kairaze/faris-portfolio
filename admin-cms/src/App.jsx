import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from './lib/supabase';

const TABS = ['Projects', 'Experiences', 'Skills', 'Messages'];

export default function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('Projects');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: 'idle', text: '' });

  const [projForm, setProjForm] = useState({
    title: '',
    subtitle: '',
    category: 'Web Development',
    description: '',
    tech_stack: '',
    highlight: '',
    featured: false,
  });

  const [expForm, setExpForm] = useState({
    company: '',
    position: '',
    type: 'Internship',
    period: '',
    location: '',
    description: '',
    responsibilities: '',
  });

  const [skillForm, setSkillForm] = useState({
    category: '',
    itemsText: '',
  });

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const loadTabData = useCallback(async () => {
    if (!supabase || !session) return;
    setLoading(true);
    setFeedback({ type: 'idle', text: '' });
    try {
      const tableMap = {
        Projects: 'projects',
        Experiences: 'experiences',
        Skills: 'skills',
        Messages: 'contact_messages',
      };
      const table = tableMap[activeTab];
      const orderCol = activeTab === 'Messages' ? 'created_at' : 'sort_order';
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .order(orderCol, { ascending: activeTab !== 'Messages' });
      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }, [activeTab, session]);

  useEffect(() => {
    loadTabData();
  }, [loadTabData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleDelete = async (table, id) => {
    if (!supabase) return;
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    setFeedback({ type: 'success', text: 'Record deleted.' });
    await loadTabData();
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    const payload = {
      title: projForm.title.trim(),
      subtitle: projForm.subtitle.trim(),
      category: projForm.category,
      description: projForm.description.trim(),
      long_description: projForm.description.trim(),
      tech_stack: projForm.tech_stack.split(',').map((s) => s.trim()).filter(Boolean),
      highlight: projForm.highlight.trim(),
      featured: projForm.featured,
      sort_order: items.length + 1,
    };
    const { error } = await supabase.from('projects').insert([payload]);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    setProjForm({ title: '', subtitle: '', category: 'Web Development', description: '', tech_stack: '', highlight: '', featured: false });
    setFeedback({ type: 'success', text: 'Project saved to Supabase.' });
    await loadTabData();
  };

  const handleCreateExperience = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    const payload = {
      company: expForm.company.trim(),
      position: expForm.position.trim(),
      type: expForm.type,
      period: expForm.period.trim(),
      location: expForm.location.trim(),
      description: expForm.description.trim(),
      responsibilities: expForm.responsibilities.split('\n').map((s) => s.trim()).filter(Boolean),
      sort_order: items.length + 1,
    };
    const { error } = await supabase.from('experiences').insert([payload]);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    setExpForm({ company: '', position: '', type: 'Internship', period: '', location: '', description: '', responsibilities: '' });
    setFeedback({ type: 'success', text: 'Experience saved to Supabase.' });
    await loadTabData();
  };

  const handleCreateSkill = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    const parsedItems = skillForm.itemsText
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const [name, level] = entry.split(':').map((s) => s.trim());
        return { name, level: level || 'Intermediate' };
      });
    const { error } = await supabase.from('skills').insert([
      { category: skillForm.category.trim(), items: parsedItems, sort_order: items.length + 1 },
    ]);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    setSkillForm({ category: '', itemsText: '' });
    setFeedback({ type: 'success', text: 'Skill category saved to Supabase.' });
    await loadTabData();
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="container">
        <div className="panel" style={{ maxWidth: '560px', margin: '48px auto' }}>
          <h1 className="panel-title">Supabase Not Configured</h1>
          <p style={{ color: 'var(--clr-white-muted)', fontSize: '14px' }}>
            Copy <code>.env.example</code> to <code>.env.local</code> and add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.
          </p>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="container">
        <div className="panel" style={{ maxWidth: '440px', margin: '48px auto' }}>
          <p>Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container">
        <div className="panel" style={{ maxWidth: '440px', margin: '64px auto' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '8px' }}>Portfolio Admin CMS</h1>
          <p style={{ fontSize: '14px', color: 'var(--clr-white-muted)', marginBottom: '20px' }}>
            Sign in with your Supabase Auth account to manage portfolio data and messages.
          </p>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="admin-email">Email</label>
              <input id="admin-email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="admin-password">Password</label>
              <input id="admin-password" type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {authError && <div className="status-banner error">{authError}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  const parsedTechPreview = projForm.tech_stack.split(',').map((s) => s.trim()).filter(Boolean);
  const parsedSkillsPreview = skillForm.itemsText
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean)
    .map((e) => {
      const [name, level] = e.split(':').map((s) => s.trim());
      return { name, level: level || 'Intermediate' };
    });

  return (
    <div className="container">
      <header className="admin-header">
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800 }}>Portfolio Admin CMS</h1>
          <p style={{ fontSize: '13px', color: 'var(--clr-white-dim)' }}>Signed in as {session.user.email}</p>
        </div>
        <button type="button" className="btn btn-outline" onClick={handleLogout}>Sign Out</button>
      </header>

      <div className="admin-tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {feedback.type !== 'idle' && (
        <div className={`status-banner ${feedback.type}`} role="status">{feedback.text}</div>
      )}

      {activeTab !== 'Messages' && (
        <div className="admin-top-grid">
          <div className="panel">
            <h2 className="panel-title">Add {activeTab.slice(0, -1)}</h2>

            {activeTab === 'Projects' && (
              <form onSubmit={handleCreateProject}>
                <div className="form-group">
                  <label htmlFor="p-title">Title</label>
                  <input id="p-title" className="form-control" placeholder="e.g. Inventory API" value={projForm.title} onChange={(e) => setProjForm({ ...projForm, title: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="p-sub">Subtitle</label>
                  <input id="p-sub" className="form-control" placeholder="e.g. Warehouse Tracking System" value={projForm.subtitle} onChange={(e) => setProjForm({ ...projForm, subtitle: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="p-cat">Category</label>
                  <select id="p-cat" className="form-control" value={projForm.category} onChange={(e) => setProjForm({ ...projForm, category: e.target.value })}>
                    <option value="Web Development">Web Development</option>
                    <option value="IoT & System">IoT &amp; System</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="p-desc">Description</label>
                  <textarea id="p-desc" className="form-control" placeholder="Describe what the system does..." value={projForm.description} onChange={(e) => setProjForm({ ...projForm, description: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="p-tech">Tech Stack (comma separated)</label>
                  <input id="p-tech" className="form-control" placeholder="ReactJS, Laravel, Supabase" value={projForm.tech_stack} onChange={(e) => setProjForm({ ...projForm, tech_stack: e.target.value })} />
                </div>
                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                  <input id="p-feat" type="checkbox" checked={projForm.featured} onChange={(e) => setProjForm({ ...projForm, featured: e.target.checked })} />
                  <label htmlFor="p-feat">Featured project</label>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Save Project</button>
              </form>
            )}

            {activeTab === 'Experiences' && (
              <form onSubmit={handleCreateExperience}>
                <div className="form-group">
                  <label htmlFor="e-comp">Company</label>
                  <input id="e-comp" className="form-control" value={expForm.company} onChange={(e) => setExpForm({ ...expForm, company: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="e-pos">Position</label>
                  <input id="e-pos" className="form-control" value={expForm.position} onChange={(e) => setExpForm({ ...expForm, position: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="e-period">Period</label>
                  <input id="e-period" className="form-control" placeholder="2025" value={expForm.period} onChange={(e) => setExpForm({ ...expForm, period: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="e-loc">Location</label>
                  <input id="e-loc" className="form-control" value={expForm.location} onChange={(e) => setExpForm({ ...expForm, location: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="e-desc">Description</label>
                  <textarea id="e-desc" className="form-control" value={expForm.description} onChange={(e) => setExpForm({ ...expForm, description: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="e-resp">Responsibilities (one per line)</label>
                  <textarea id="e-resp" className="form-control" value={expForm.responsibilities} onChange={(e) => setExpForm({ ...expForm, responsibilities: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Save Experience</button>
              </form>
            )}

            {activeTab === 'Skills' && (
              <form onSubmit={handleCreateSkill}>
                <div className="form-group">
                  <label htmlFor="s-cat">Category</label>
                  <input id="s-cat" className="form-control" placeholder="Cloud & DevOps" value={skillForm.category} onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="s-items">Skills (Name:Level, comma separated)</label>
                  <textarea id="s-items" className="form-control" placeholder="Docker:Intermediate, Linux:Advanced" value={skillForm.itemsText} onChange={(e) => setSkillForm({ ...skillForm, itemsText: e.target.value })} required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Save Skill Group</button>
              </form>
            )}
          </div>

          <div className="panel">
            <h2 className="panel-title">Live Card Preview</h2>
            <div className="preview-card">
              {activeTab === 'Projects' && (
                <>
                  <div className="preview-kicker">{projForm.category}{projForm.featured ? ' · Featured' : ''}</div>
                  <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '4px' }}>
                    {projForm.title || 'Project Title'}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--clr-white-dim)', marginBottom: '12px' }}>
                    {projForm.subtitle || 'Project subtitle appears here'}
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--clr-white-muted)', marginBottom: '14px' }}>
                    {projForm.description || 'Start typing a description to preview how this project card will appear on the public portfolio.'}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {(parsedTechPreview.length ? parsedTechPreview : ['ReactJS', 'Supabase']).map((t, i) => (
                      <span key={i} className="badge">{t}</span>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 'Experiences' && (
                <>
                  <div className="preview-kicker">{expForm.period || '2026'} · {expForm.type}</div>
                  <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '4px' }}>
                    {expForm.position || 'Position Title'}
                  </h3>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--clr-white-muted)', marginBottom: '10px' }}>
                    {expForm.company || 'Company Name'} {expForm.location ? `(${expForm.location})` : ''}
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--clr-white-muted)' }}>
                    {expForm.description || 'Experience summary will appear here as you type.'}
                  </p>
                </>
              )}

              {activeTab === 'Skills' && (
                <>
                  <div className="preview-kicker">Skill Matrix Group</div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '12px' }}>
                    {skillForm.category || 'Category Name'}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {(parsedSkillsPreview.length ? parsedSkillsPreview : [{ name: 'Example Skill', level: 'Intermediate' }]).map((s, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                        <span style={{ color: 'var(--clr-white-muted)' }}>{s.name}</span>
                        <span style={{ color: 'var(--clr-accent-light)', fontSize: '12px', fontWeight: 600 }}>{s.level}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="panel">
        <h2 className="panel-title">{activeTab} ({items.length})</h2>
        {loading ? (
          <p style={{ color: 'var(--clr-white-muted)' }}>Loading...</p>
        ) : items.length === 0 ? (
          <p style={{ color: 'var(--clr-white-muted)' }}>No records found.</p>
        ) : (
          <div className="admin-list">
            {items.map((item) => {
              const tableMap = {
                Projects: 'projects',
                Experiences: 'experiences',
                Skills: 'skills',
                Messages: 'contact_messages',
              };
              return (
                <div key={item.id} className="admin-item">
                  <div>
                    <strong style={{ display: 'block' }}>{item.title || item.position || item.category || item.name}</strong>
                    <span style={{ fontSize: '13px', color: 'var(--clr-white-muted)' }}>
                      {item.company || item.subtitle || item.email || `${(item.items || []).length} skills`}
                    </span>
                    {item.message && (
                      <p style={{ fontSize: '13.5px', color: 'var(--clr-white-muted)', marginTop: '6px' }}>{item.message}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ minHeight: '36px', padding: '4px 12px', fontSize: '12px' }}
                    onClick={() => handleDelete(tableMap[activeTab], item.id)}
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

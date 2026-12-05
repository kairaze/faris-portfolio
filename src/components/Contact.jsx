import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import '../styles/sections.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setStatus({
        type: 'error',
        text: 'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local to enable message delivery.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
      ]);

      if (error) throw error;

      setForm({ name: '', email: '', subject: '', message: '' });
      setStatus({ type: 'success', text: 'Message sent. Thank you for reaching out.' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Failed to send message. Please email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const links = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      isPlaceholder: false,
    },
    {
      label: 'LinkedIn',
      value: personalInfo.linkedin.includes('your-profile') ? '[Update LinkedIn URL]' : 'faris-awshaf',
      href: personalInfo.linkedin,
      isPlaceholder: personalInfo.linkedin.includes('your-profile'),
    },
    {
      label: 'GitHub',
      value: personalInfo.github.includes('your-username')
        ? '[Update GitHub URL]'
        : personalInfo.github.replace('https://github.com/', '@'),
      href: personalInfo.github,
      isPlaceholder: personalInfo.github.includes('your-username'),
    },
  ];

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Contact</div>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-desc">
            Open to full-time roles, freelance engineering work, and technical collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div>
            <div className="contact-links">
              {links.map((item) =>
                item.isPlaceholder ? (
                  <div key={item.label} className="contact-link-item" style={{ opacity: 0.7 }}>
                    <div>
                      <div className="contact-link-label">{item.label}</div>
                      <div className="contact-link-value">{item.value}</div>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--clr-white-dim)' }}>Placeholder</span>
                  </div>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === 'Email' ? undefined : '_blank'}
                    rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                    className="contact-link-item"
                  >
                    <div>
                      <div className="contact-link-label">{item.label}</div>
                      <div className="contact-link-value">{item.value}</div>
                    </div>
                    <span style={{ fontSize: '13px', color: 'var(--clr-accent)' }}>Open</span>
                  </a>
                )
              )}
            </div>

            <blockquote className="contact-quote">
              <p>
                &ldquo;The piano has a beautiful quality: every key, when pressed with intention, produces something meaningful. I try to bring the same intentionality to every line of code.&rdquo;
              </p>
              <cite>Faris Awshaf</cite>
            </blockquote>
          </div>

          <div className="contact-form-card">
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', color: 'var(--clr-white)' }}>
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-control"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-control"
                  placeholder="Role, project, or inquiry"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  placeholder="Drop your message here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              {status.type !== 'idle' && (
                <div className={`status-banner ${status.type}`} style={{ marginBottom: '16px' }} role="status">
                  {status.text}
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

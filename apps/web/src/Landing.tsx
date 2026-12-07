import { ArrowRight, CalendarDays, Check, ChevronRight, Layers3, LayoutGrid, Plus, Send, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import './landing.css';

const workflow = [
  { icon: Layers3, title: 'Keep brands organized', description: 'Give every brand its own workspace so the right people can find what they need.', status: 'Available in the foundation' },
  { icon: CalendarDays, title: 'Plan the week in one place', description: 'See drafts, reviews, and scheduled posts together on a shared content calendar.', status: 'Planned' },
  { icon: Sparkles, title: 'Get a head start on content', description: 'Use AI to draft captions and explore ideas, then refine them in your brand’s voice.', status: 'Planned' },
];

const previewPosts = [
  { day: '13', title: 'Spring collection teaser', format: 'Instagram · Reel', state: 'Scheduled', tone: 'green', icon: Send },
  { day: '14', title: 'Behind the scenes', format: 'LinkedIn · Image', state: 'In review', tone: 'pink', icon: Check },
  { day: '16', title: 'Weekend edit', format: 'Instagram · Carousel', state: 'Draft', tone: 'blue', icon: Layers3 },
];

function WorkspacePreview() {
  return (
    <figure className="flow-preview">
      <div className="flow-preview-window" aria-hidden="true">
        <div className="flow-preview-top">
          <span className="flow-preview-brand"><span>N</span> Northstar Studio</span>
          <span className="flow-preview-avatar">NS</span>
        </div>
        <div className="flow-preview-body">
          <aside className="flow-preview-rail">
            <LayoutGrid />
            <CalendarDays className="active" />
            <Layers3 />
            <Sparkles />
          </aside>
          <div className="flow-preview-content">
            <div className="flow-preview-heading">
              <div><span>CONTENT CALENDAR</span><strong>Publishing plan</strong></div>
              <span className="flow-preview-new"><Plus size={13} /> New post</span>
            </div>
            <div className="flow-preview-week">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, index) => (
                <div key={day} className={index === 1 ? 'active' : ''}><span>{day}</span><strong>{index + 12}</strong></div>
              ))}
            </div>
            <div className="flow-preview-posts">
              {previewPosts.map(({ day, title, format, state, tone, icon: Icon }) => (
                <div className="flow-preview-post" key={title}>
                  <span className={'flow-post-icon ' + tone}><Icon size={15} /></span>
                  <span className="flow-post-name"><strong>{title}</strong><small>{format} · May {day}</small></span>
                  <span className={'flow-post-state ' + tone}>{state}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption>Concept preview · Content calendar</figcaption>
    </figure>
  );
}

export function Landing({ signedIn, brand }: { signedIn: boolean; brand: ReactNode }) {
  const accountRoute = signedIn ? '/workspaces' : '/sign-up';
  const accountLabel = signedIn ? 'Open dashboard' : 'Create workspace';

  return (
    <div className="flow-landing">
      <header className="flow-header">
        <div className="flow-wrap flow-header-inner">
          {brand}
          <nav className="flow-nav" aria-label="Main navigation">
            <a href="#workflow">Workflow</a>
            <a href="#availability">Early access</a>
          </nav>
          <nav className="flow-account" aria-label="Account">
            {!signedIn && <Link className="flow-sign-in" to="/sign-in">Sign in</Link>}
            <Link className="flow-button flow-button-compact" to={accountRoute}>
              {signedIn ? 'Dashboard' : 'Get started'} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>
      <main>
        <section className="flow-hero flow-wrap" aria-labelledby="flow-title">
          <img className="campaign-photo" src="/media/campaign.jpg" alt="" fetchPriority="high" />
          <div className="flow-hero-copy">
            <p className="flow-kicker"><span aria-hidden="true" /> Social media workspace</p>
            <h1 id="flow-title">Your brand,<br /><em>in motion.</em></h1>
            <p className="flow-lead">Give every brand a home and every creative team a shared space to work.</p>
            <div className="flow-actions">
              <Link className="flow-button" to={accountRoute}>{accountLabel} <ArrowRight size={18} aria-hidden="true" /></Link>
              <a className="flow-secondary" href="#workflow">Explore the workflow <ChevronRight size={17} aria-hidden="true" /></a>
            </div>
          </div>

        </section>

        <section id="workflow" className="flow-workflow flow-wrap">
          <div className="flow-section-heading">
            <h2>From first idea<br />to publish day.</h2>
            <p>Brand2Flow starts with dedicated workspaces for brands and teams. The next releases add tools to create, review, and schedule content.</p>
          </div>
          <WorkspacePreview />
          <div className="flow-cards">
            {workflow.map(({ icon: Icon, title, description, status }) => (
              <article className="flow-card" key={title}>
                <span className="flow-card-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <small>{status}</small>
              </article>
            ))}
          </div>
        </section>

        <section id="availability" className="flow-availability flow-wrap">
          <div className="flow-cta">
            <div>
              <h2>Start with your first brand.</h2>
              <p>The initial release covers accounts and workspaces. Social connections and scheduled publishing are on the roadmap.</p>
            </div>
            <Link className="flow-button" to={accountRoute}>{accountLabel} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
      <footer className="flow-footer flow-wrap">
        {brand}
        <span>Connect. Automate. Grow.</span>
      </footer>
    </div>
  );
}

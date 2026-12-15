import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText, PlusCircle, AlertTriangle, RefreshCw, ShieldCheck,
  Crown, Users, Sparkles, TrendingUp, Send, CheckCircle2,
  Copy, Check, LogOut, Settings, Calendar
} from 'lucide-react';

const ALLOWED_DOMAIN = 'caliberinc.co';
const BRAND_NAME = 'CALIBER PLATFORMS';
const PORTFOLIO_BRANDS = ['The News Movement', 'The Recount', 'Capsule', 'The Caliber Collective', 'SaySo'];

const PLATFORMS = [
  { id: 'youtube', name: 'YouTube', lead: 'Justin Goldberg', badge: 'YT', color: 'text-red-700 bg-red-50 border-red-200' },
  { id: 'linkedin', name: 'LinkedIn', lead: 'Justin Goldberg', badge: 'IN', color: 'text-sky-800 bg-sky-50 border-sky-200' },
  { id: 'meta', name: 'Meta (FB & IG)', lead: 'Justin Goldberg', badge: 'MT', color: 'text-indigo-800 bg-indigo-50 border-indigo-200' },
  { id: 'tiktok', name: 'TikTok', lead: 'Becca Hutson', badge: 'TT', color: 'text-rose-700 bg-rose-50 border-rose-200' },
  { id: 'substack', name: 'Substack', lead: 'Becca Hutson', badge: 'SB', color: 'text-orange-800 bg-orange-50 border-orange-200' },
  { id: 'beehiiv', name: 'Beehiiv', lead: 'Becca Hutson', badge: 'BH', color: 'text-amber-800 bg-amber-50 border-amber-200' },
];

const INITIAL_DATA = {
  youtube: {
    lastContactDate: '2026-12-11',
    lastContactBy: 'Justin Goldberg',
    contacts: [
      { id: 'c1', name: 'Sarah Jenkins', title: 'Director, News & Digital Partnerships', team: 'Executive / Lead', isSeniorMost: true },
      { id: 'c2', name: 'David Kim', title: 'Partner Solutions Manager', team: 'Technical / CMS', isSeniorMost: false },
      { id: 'c3', name: 'Priya Nair', title: 'Shorts Content Strategist', team: 'Editorial / Social', isSeniorMost: false },
    ],
    insights: [
      '12-18 min deep-dive explainers paired with 45s Shorts teasers via Related Video drive +22% session watch time.',
      'Podcast video feeds receiving preferential placement on YouTube Music and CTV surfaces.'
    ],
    betas: [
      'Thumbnails A/B/C Test & Compare live across Caliber channels (+6% CTR).',
      'AI Dubbing Multi-Language Audio Q1 2027 beta slot offered.'
    ],
    nextSteps: 'Justin to confirm 2 flagship shows for Q1 AI Dubbing beta with Sarah Jenkins by Dec 19.',
    escalations: [
      { id: 'e1', issue: 'False-positive demonetization on flagship doc episode', status: 'Resolved', note: 'Bypassed queue via Sarah Jenkins; restored in 3 hrs.' }
    ]
  },
  linkedin: {
    lastContactDate: '2026-12-09',
    lastContactBy: 'Commercial Lead',
    contacts: [
      { id: 'c4', name: 'Marcus Vance', title: 'Head of Editorial & Creator Strategy', team: 'Editorial / Commercial', isSeniorMost: true },
      { id: 'c5', name: 'Hannah Abbott', title: 'B2B Media Partner Manager', team: 'Commercial', isSeniorMost: false },
    ],
    insights: [
      'Native PDF document carousels + first-person executive commentary outperform link posts by 3.4x reach.',
    ],
    betas: [
      'Sponsored Newsletter Boosts self-serve unit launching in January for direct subscriber acquisition.'
    ],
    nextSteps: 'Justin to align with Editorial & Commercial on piloting Sponsored Newsletter Boosts in January.',
    escalations: []
  },
  meta: {
    lastContactDate: '2026-12-12',
    lastContactBy: 'Social Lead',
    contacts: [
      { id: 'c6', name: 'Elena Rostova', title: 'Strategic Partner Manager, Media', team: 'Lead / Social', isSeniorMost: true },
      { id: 'c7', name: 'Carlos Mendez', title: 'Technical Partner Engineer', team: 'Product / Tech', isSeniorMost: false },
      { id: 'c8', name: 'Rachel Cho', title: 'IG Creator & Publisher Partnerships', team: 'Social', isSeniorMost: false },
    ],
    insights: [
      'Threads referral traffic up 35% MoM on breaking news hooks with conversational follow-up replies.',
      'IG Broadcast Channels driving high-intent repeat clicks on morning briefings.'
    ],
    betas: [
      'Threads Scheduled Posting & Insights API parity rolling out across CMS tools.',
      'IG Reels Trial Mode testing hooks with non-followers before main grid.'
    ],
    nextSteps: 'Standardize IG Trial Reels testing across core brands; Justin to review Q1 Reels bonus with Elena.',
    escalations: [
      { id: 'e2', issue: 'Domain link-preview throttling on sub-brands', status: 'Resolved', note: 'Escalated to Elena; scraper cache reset & allowlist confirmed.' }
    ]
  },
  tiktok: {
    lastContactDate: '2026-12-10',
    lastContactBy: 'Becca Hutson',
    contacts: [
      { id: 'c9', name: 'Devon Brooks', title: 'Lead, Publisher & Media Partnerships', team: 'Lead / Editorial', isSeniorMost: true },
      { id: 'c10', name: 'Samira Patel', title: 'Editorial & News Partner Manager', team: 'Editorial', isSeniorMost: false },
      { id: 'c11', name: 'Jordan Lee', title: 'Commercial Branded Content Lead', team: 'Commercial', isSeniorMost: false },
    ],
    insights: [
      'Search-intent evergreen explainers generate 60%+ of views from TikTok Search after day 7.',
      'Photo-mode carousels with bold headline overlays outperform talking-head clips on save rates.'
    ],
    betas: [
      'Publisher Monetization Rev-Share Pilot (mid-roll ads on >2 min videos; closes Jan 15).'
    ],
    nextSteps: 'Becca to submit top 4 evergreen verticals to Devon Brooks for >2-min rev-share pilot.',
    escalations: [
      { id: 'e3', issue: 'Branded-content whitelisting delay on Q4 campaign', status: 'Closed', note: 'Direct escalation to Devon cleared permissions within 24 hrs.' }
    ]
  },
  substack: {
    lastContactDate: '2026-12-04',
    lastContactBy: 'Editorial Lead',
    contacts: [
      { id: 'c12', name: 'Claire Lin', title: 'Head of Publisher Growth', team: 'Lead / Audience Dev', isSeniorMost: true },
      { id: 'c13', name: 'Noah Sterling', title: 'Partner Onboarding Specialist', team: 'Audience Dev', isSeniorMost: false },
    ],
    insights: [
      'Substack Notes quotes with embedded audio/video convert free readers to paid 2x faster than restacks.'
    ],
    betas: [
      'Direct Video Monetization & Paywalled Clips rolling out inside posts and Notes.'
    ],
    nextSteps: 'Becca to host 20-min cross-brand working group audit to map recommendation pairings.',
    escalations: []
  },
  beehiiv: {
    lastContactDate: '2026-12-08',
    lastContactBy: 'Audience Dev Lead',
    contacts: [
      { id: 'c14', name: 'Tyler Grant', title: 'VP, Enterprise Accounts', team: 'Lead / Commercial', isSeniorMost: true },
      { id: 'c15', name: 'Maya Lin', title: 'Enterprise Success Manager', team: 'Audience Dev', isSeniorMost: false },
      { id: 'c16', name: 'Owen Brooks', title: 'Ad Network Operations Lead', team: 'Commercial', isSeniorMost: false },
    ],
    insights: [
      'Suppressing 90-day inactive cohorts on daily sends lifted open rates +4.8 pts and improved Gmail primary tab placement.'
    ],
    betas: [
      'Web-to-Newsletter AI Personalization beta tailoring landing pages by referral source.'
    ],
    nextSteps: 'Audience Dev to test dynamic landing page personalization on 2 funnels; Becca to review enterprise CPMs with Tyler.',
    escalations: []
  }
};

export default function App() {
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('caliber_user_email') || '');
  const [loginInput, setLoginInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('report');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [platformData, setPlatformData] = useState(() => {
    const saved = localStorage.getItem('caliber_platform_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [asanaToken, setAsanaToken] = useState(() => localStorage.getItem('caliber_asana_token') || '');
  const [asanaProjectGid, setAsanaProjectGid] = useState(() => localStorage.getItem('caliber_asana_project') || '');
  const [syncStatus, setSyncStatus] = useState('idle');
  const [syncMessage, setSyncMessage] = useState('');

  const [formPlatform, setFormPlatform] = useState('youtube');
  const [formTeam, setFormTeam] = useState('Editorial');
  const [formBrand, setFormBrand] = useState('The News Movement');
  const [formContactDate, setFormContactDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [formContactName, setFormContactName] = useState('');
  const [formContactTitle, setFormContactTitle] = useState('');
  const [formIsSenior, setFormIsSenior] = useState(false);
  const [formInsights, setFormInsights] = useState('');
  const [formBetas, setFormBetas] = useState('');
  const [formNextStep, setFormNextStep] = useState('');
  const [formEscalation, setFormEscalation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitBanner, setSubmitBanner] = useState('');
  const [copiedReport, setCopiedReport] = useState(false);

  useEffect(() => {
    localStorage.setItem('caliber_platform_data', JSON.stringify(platformData));
  }, [platformData]);

  const handleLogin = (e) => {
    e.preventDefault();
    const clean = loginInput.trim().toLowerCase();
    if (!clean.endsWith(`@${ALLOWED_DOMAIN}`) || clean.length <= ALLOWED_DOMAIN.length + 1) {
      setLoginError(`Access restricted to @${ALLOWED_DOMAIN} email addresses.`);
      return;
    }
    setLoginError('');
    setUserEmail(clean);
    localStorage.setItem('caliber_user_email', clean);
  };

  const handleLogout = () => {
    setUserEmail('');
    localStorage.removeItem('caliber_user_email');
  };

  const saveAsanaConfig = (e) => {
    e.preventDefault();
    localStorage.setItem('caliber_asana_token', asanaToken.trim());
    localStorage.setItem('caliber_asana_project', asanaProjectGid.trim());
    setSyncMessage('Asana credentials saved locally on this device.');
    setTimeout(() => setSyncMessage(''), 3000);
  };

  const pullFromAsana = async () => {
    if (!asanaToken || !asanaProjectGid) {
      setSyncStatus('error');
      setSyncMessage('Enter your Asana PAT and Project GID first.');
      return;
    }
    setSyncStatus('syncing');
    setSyncMessage('Pulling working group tasks from Asana...');
    try {
      const res = await fetch(
        `https://app.asana.com/api/1.0/projects/${asanaProjectGid}/tasks?opt_fields=name,notes,completed,created_at,tags.name`,
        { headers: { Authorization: `Bearer ${asanaToken}` } }
      );
      if (!res.ok) throw new Error(`Asana API error (${res.status})`);
      const json = await res.json();
      const tasks = json.data || [];

      setPlatformData((prev) => {
        const next = JSON.parse(JSON.stringify(prev));
        tasks.forEach((task) => {
          const titleLower = (task.name || '').toLowerCase();
          const matched = PLATFORMS.find(
            (p) =>
              titleLower.includes(p.id) ||
              titleLower.includes(p.name.toLowerCase()) ||
              (task.tags || []).some((t) => t.name.toLowerCase().includes(p.id))
          );
          if (!matched) return;
          const pData = next[matched.id];
          const noteText = (task.notes || '').trim();
          if (titleLower.includes('escalation') || titleLower.includes('[risk]')) {
            if (!pData.escalations.some((e) => e.issue === task.name)) {
              pData.escalations.unshift({
                id: task.gid,
                issue: task.name,
                status: task.completed ? 'Resolved' : 'Open - Routed to Lead',
                note: noteText || 'Synced from Asana'
              });
            }
          } else if (titleLower.includes('beta') || titleLower.includes('rollout')) {
            if (noteText && !pData.betas.includes(noteText)) pData.betas.unshift(noteText);
          } else if (noteText && !pData.insights.includes(noteText)) {
            pData.insights.unshift(noteText);
          }
          if (task.created_at) {
            const d = task.created_at.slice(0, 10);
            if (d > pData.lastContactDate) pData.lastContactDate = d;
          }
        });
        return next;
      });

      setSyncStatus('synced');
      setSyncMessage(`Synced ${tasks.length} Asana tasks into Monthly Report.`);
    } catch (err) {
      setSyncStatus('error');
      setSyncMessage(err.message || 'Failed to sync with Asana.');
    }
  };

  const pushTaskToAsana = async (platformMeta, payload) => {
    if (!asanaToken || !asanaProjectGid) return false;
    const isEsc = Boolean(payload.escalation);
    const taskName = isEsc
      ? `[ESCALATION - ${platformMeta.name}] ${payload.escalation.slice(0, 70)}`
      : `[${platformMeta.name} Intel] ${payload.brand} · ${payload.contactName || payload.team} (${payload.contactDate})`;

    const notesLines = [
      `Organization: Caliber (@${ALLOWED_DOMAIN})`,
      `Brand / Unit: ${payload.brand}`,
      `Platform: ${platformMeta.name}`,
      `Platform Lead: ${platformMeta.lead}`,
      `Submitted By: ${userEmail} (${payload.team})`,
      `Last Known Contact Date: ${payload.contactDate}`,
      payload.contactName ? `Platform Contact: ${payload.contactName} (${payload.contactTitle || 'Partner'}) ${payload.isSenior ? '[SENIOR-MOST]' : ''}` : '',
      payload.insights ? `
Insights / Trends Working:
${payload.insights}` : '',
      payload.betas ? `
Betas / Rollouts:
${payload.betas}` : '',
      payload.nextStep ? `
Recommended Next Step:
${payload.nextStep}` : '',
      payload.escalation ? `
Escalation Flagged:
${payload.escalation}` : '',
    ].filter(Boolean).join('\n');

    const res = await fetch('https://app.asana.com/api/1.0/tasks', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${asanaToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: { name: taskName, notes: notesLines, projects: [asanaProjectGid] },
      }),
    });
    return res.ok;
  };

  const handleIntakeSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const platformMeta = PLATFORMS.find((p) => p.id === formPlatform);

    setPlatformData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const target = next[formPlatform];
      target.lastContactDate = formContactDate;
      target.lastContactBy = `${userEmail.split('@')[0]} (${formBrand} · ${formTeam})`;

      if (formContactName.trim()) {
        if (formIsSenior) {
          target.contacts = target.contacts.map((c) => ({ ...c, isSeniorMost: false }));
        }
        target.contacts.unshift({
          id: `c-${Date.now()}`,
          name: formContactName.trim(),
          title: formContactTitle.trim() || 'Platform Contact',
          team: `${formBrand} · ${formTeam}`,
          isSeniorMost: formIsSenior || target.contacts.length === 0,
        });
      }
      if (formInsights.trim()) target.insights.unshift(`[${formBrand}] ${formInsights.trim()}`);
      if (formBetas.trim()) target.betas.unshift(`[${formBrand}] ${formBetas.trim()}`);
      if (formNextStep.trim()) target.nextSteps = formNextStep.trim();
      if (formEscalation.trim()) {
        target.escalations.unshift({
          id: `esc-${Date.now()}`,
          issue: formEscalation.trim(),
          status: `Routed to ${platformMeta.lead}`,
          note: `${formBrand} · Flagged by ${userEmail} on ${formContactDate}`
        });
      }
      return next;
    });

    let pushed = false;
    try {
      pushed = await pushTaskToAsana(platformMeta, {
        brand: formBrand,
        team: formTeam,
        contactDate: formContactDate,
        contactName: formContactName,
        contactTitle: formContactTitle,
        isSenior: formIsSenior,
        insights: formInsights,
        betas: formBetas,
        nextStep: formNextStep,
        escalation: formEscalation,
      });
    } catch (_) {}

    setFormContactName('');
    setFormContactTitle('');
    setFormIsSenior(false);
    setFormInsights('');
    setFormBetas('');
    setFormNextStep('');
    setFormEscalation('');
    setSubmitting(false);
    setSubmitBanner(
      pushed
        ? `Logged to Caliber Monthly Report & synced to Asana (${platformMeta.lead}).`
        : `Logged to Caliber Monthly Report. Connect Asana in Sync tab to push tasks.`
    );
    setTimeout(() => {
      setSubmitBanner('');
      setActiveTab('report');
    }, 1800);
  };

  const promoteSeniorContact = (platformId, contactId) => {
    setPlatformData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next[platformId].contacts = next[platformId].contacts.map((c) => ({
        ...c,
        isSeniorMost: c.id === contactId,
      }));
      return next;
    });
  };

  const copyExecutiveReadout = () => {
    const monthLabel = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const lines = [
      `CALIBER MONTHLY PLATFORM READOUT — ${monthLabel.toUpperCase()}`,
      `Leads: Justin Goldberg & Becca Hutson | Internal (@${ALLOWED_DOMAIN})`,
      `========================================================
`
    ];
    PLATFORMS.forEach((p) => {
      const d = platformData[p.id];
      const senior = d.contacts.find((c) => c.isSeniorMost) || d.contacts[0];
      const others = d.contacts.filter((c) => c.id !== senior?.id);
      lines.push(`## ${p.name.toUpperCase()} (Lead: ${p.lead})`);
      lines.push(`- Senior-Most Contact: ${senior ? `${senior.name} (${senior.title})` : 'Unassigned'}`);
      if (others.length) {
        lines.push(`- Other Contacts: ${others.map((o) => `${o.name} [${o.title}]`).join(', ')}`);
      }
      lines.push(`- Last Contact: ${d.lastContactDate} by ${d.lastContactBy}`);
      if (d.insights.length) lines.push(`- Insights/Trends: ${d.insights.join(' | ')}`);
      if (d.betas.length) lines.push(`- Betas/Rollouts: ${d.betas.join(' | ')}`);
      lines.push(`- Next Steps: ${d.nextSteps}
`);
    });
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  const allEscalations = useMemo(() => {
    return PLATFORMS.flatMap((p) =>
      (platformData[p.id]?.escalations || []).map((e) => ({
        ...e,
        platformName: p.name,
        lead: p.lead,
        badge: p.badge,
        color: p.color,
      }))
    );
  }, [platformData]);

  // --- CALIBER BRANDED ACCESS GATE (@caliberinc.co) ---
  if (!userEmail) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#111111] flex flex-col justify-between p-6 pt-safe pb-safe">
        <div className="max-w-md w-full mx-auto my-auto space-y-6">
          <div className="border-b-2 border-[#111111] pb-4 flex items-center justify-between">
            <span className="font-serif text-2xl font-bold tracking-[0.18em] text-[#111111]">{BRAND_NAME}</span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#444444]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" />
              @{ALLOWED_DOMAIN}
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666]">
              Platform Intelligence & Monthly Briefing
            </p>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111] leading-tight">
              Working Group Intel & Senior Contacts
            </h1>
            <p className="text-sm text-[#444444] leading-relaxed">
              Sign in with your <span className="font-semibold text-[#111111]">@{ALLOWED_DOMAIN}</span> email across The News Movement, The Recount, Capsule, The Caliber Collective, and SaySo.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#333333] mb-1.5">
                Caliber Email Address
              </label>
              <input
                type="email"
                required
                placeholder={`name@${ALLOWED_DOMAIN}`}
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                className="w-full px-4 py-3.5 rounded-lg bg-white border border-[#CCCCCC] text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111] text-base"
              />
              {loginError && <p className="text-xs text-red-700 font-medium mt-2">{loginError}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#111111] hover:bg-[#262626] active:scale-[0.99] text-[#FAF9F6] font-semibold text-base transition"
            >
              Sign In to Caliber Platforms
            </button>
          </form>

          <div className="p-4 rounded-lg bg-white border border-[#E5E2DC] text-xs text-[#444444] space-y-1">
            <p className="font-bold text-[#111111]">Install on iPhone</p>
            <p>Open in Safari, tap <span className="font-semibold text-[#111111]">Share</span>, and select <span className="font-semibold text-[#111111]">Add to Home Screen</span>.</p>
          </div>
        </div>
      </div>
    );
  }

  const visiblePlatforms = selectedPlatform === 'all'
    ? PLATFORMS
    : PLATFORMS.filter((p) => p.id === selectedPlatform);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] flex flex-col pb-24">
      {/* Caliber Editorial Masthead */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#111111] px-4 pt-safe pb-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-sm font-bold tracking-[0.18em] text-[#111111]">{BRAND_NAME}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#EAE7E1] text-[#333333]">
                @{ALLOWED_DOMAIN}
              </span>
            </div>
            <h1 className="font-serif text-lg font-bold text-[#111111] tracking-tight">
              {activeTab === 'report' && 'Monthly Platform Report'}
              {activeTab === 'intake' && 'Working Group Intake'}
              {activeTab === 'escalations' && 'Senior Escalations'}
              {activeTab === 'asana' && 'Asana & Account'}
            </h1>
          </div>

          {activeTab === 'report' && (
            <button
              onClick={copyExecutiveReadout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#111111] text-xs font-semibold text-[#111111] active:bg-[#EAE7E1]"
            >
              {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5 text-[#111111]" />}
              {copiedReport ? 'Copied' : 'Readout'}
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-4 space-y-5">
        {activeTab === 'report' && (
          <>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                onClick={() => setSelectedPlatform('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition border ${
                  selectedPlatform === 'all'
                    ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                    : 'bg-white text-[#444444] border-[#D6D3CD]'
                }`}
              >
                All 6 Platforms
              </button>
              {PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPlatform(p.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition border ${
                    selectedPlatform === p.id
                      ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                      : 'bg-white text-[#444444] border-[#D6D3CD]'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {visiblePlatforms.map((platform) => {
                const data = platformData[platform.id];
                const seniorContact = data.contacts.find((c) => c.isSeniorMost) || data.contacts[0];
                const otherContacts = data.contacts.filter((c) => c.id !== seniorContact?.id);

                return (
                  <section
                    key={platform.id}
                    className="rounded-xl bg-white border border-[#DCD8D0] p-4 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3 border-b border-[#EFECE6] pb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center font-bold text-xs ${platform.color}`}>
                          {platform.badge}
                        </div>
                        <div>
                          <h2 className="font-serif text-base font-bold text-[#111111]">{platform.name}</h2>
                          <p className="text-xs text-[#555555]">
                            Lead: <span className="font-semibold text-[#111111]">{platform.lead}</span>
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#111111] bg-[#FAF9F6] px-2.5 py-1 rounded border border-[#DCD8D0]">
                          <Calendar className="w-3 h-3 text-[#555555]" />
                          {data.lastContactDate}
                        </span>
                        <p className="text-[10px] text-[#666666] mt-1">by {data.lastContactBy}</p>
                      </div>
                    </div>

                    {/* Senior-Most Contact */}
                    <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#111111]/20 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                          <Crown className="w-3.5 h-3.5 text-amber-700" />
                          Senior-Most Contact
                        </span>
                        {seniorContact?.team && (
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#EAE7E1] text-[#333333]">
                            {seniorContact.team}
                          </span>
                        )}
                      </div>
                      {seniorContact ? (
                        <div>
                          <p className="text-sm font-bold text-[#111111]">{seniorContact.name}</p>
                          <p className="text-xs text-[#555555]">{seniorContact.title}</p>
                        </div>
                      ) : (
                        <p className="text-xs text-[#666666]">No senior contact mapped yet.</p>
                      )}
                    </div>

                    {/* Other Mapped Contacts */}
                    {otherContacts.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#555555] flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5" />
                          Other Mapped Contacts ({otherContacts.length})
                        </p>
                        <div className="divide-y divide-[#EFECE6] rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] px-3">
                          {otherContacts.map((contact) => (
                            <div key={contact.id} className="py-2 flex items-center justify-between gap-2">
                              <div>
                                <p className="text-xs font-semibold text-[#111111]">{contact.name}</p>
                                <p className="text-[11px] text-[#666666]">{contact.title}</p>
                              </div>
                              <button
                                onClick={() => promoteSeniorContact(platform.id, contact.id)}
                                className="text-[10px] font-semibold px-2.5 py-1 rounded bg-white hover:bg-[#EAE7E1] text-[#333333] border border-[#CCCCCC]"
                              >
                                Make Senior
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Insights & Trends */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Insights & Trends Working
                      </p>
                      <ul className="space-y-1.5">
                        {data.insights.map((item, idx) => (
                          <li key={idx} className="text-xs text-[#222222] leading-relaxed pl-3 border-l-2 border-emerald-700/50">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Betas & Rollouts */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Betas & Rollouts
                      </p>
                      <ul className="space-y-1.5">
                        {data.betas.map((item, idx) => (
                          <li key={idx} className="text-xs text-[#222222] leading-relaxed pl-3 border-l-2 border-sky-800/50">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Lead Priority Next Step */}
                    <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC]">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#666666] mb-1">
                        Lead Priority Next Step
                      </p>
                      <p className="text-xs font-medium text-[#111111] leading-relaxed">{data.nextSteps}</p>
                    </div>
                  </section>
                );
              })}
            </div>
          </>
        )}

        {activeTab === 'intake' && (
          <form onSubmit={handleIntakeSubmit} className="space-y-4">
            {submitBanner && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {submitBanner}
              </div>
            )}

            <div className="rounded-xl bg-white border border-[#DCD8D0] p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#444444] mb-1.5">
                    Platform Group
                  </label>
                  <select
                    value={formPlatform}
                    onChange={(e) => setFormPlatform(e.target.value)}
                    className="w-full px-3 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#444444] mb-1.5">
                    Caliber Brand
                  </label>
                  <select
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full px-3 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    {PORTFOLIO_BRANDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#444444] mb-1.5">
                    Your Team
                  </label>
                  <select
                    value={formTeam}
                    onChange={(e) => setFormTeam(e.target.value)}
                    className="w-full px-3 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                  >
                    <option>Editorial</option>
                    <option>Social</option>
                    <option>Commercial</option>
                    <option>Audience Dev</option>
                    <option>Product / Tech</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#444444] mb-1.5">
                    Last Contact Date
                  </label>
                  <input
                    type="date"
                    value={formContactDate}
                    onChange={(e) => setFormContactDate(e.target.value)}
                    className="w-full px-3 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between text-xs">
                <span className="text-[#555555]">Auto-Routes to Platform Lead:</span>
                <span className="font-bold text-[#111111]">
                  {PLATFORMS.find((p) => p.id === formPlatform)?.lead}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#DCD8D0] p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                Platform Contact Intel (Optional)
              </p>
              <input
                type="text"
                placeholder="Contact Name (e.g. Sarah Jenkins)"
                value={formContactName}
                onChange={(e) => setFormContactName(e.target.value)}
                className="w-full px-3.5 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
              />
              <input
                type="text"
                placeholder="Role / Title (e.g. Director, Media Partnerships)"
                value={formContactTitle}
                onChange={(e) => setFormContactTitle(e.target.value)}
                className="w-full px-3.5 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
              />
              <label className="flex items-center gap-2.5 pt-1 text-xs text-[#222222] font-medium">
                <input
                  type="checkbox"
                  checked={formIsSenior}
                  onChange={(e) => setFormIsSenior(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#111111]"
                />
                Set as <span className="font-bold text-[#111111]">Senior-Most Contact</span> for this platform
              </label>
            </div>

            <div className="rounded-xl bg-white border border-[#DCD8D0] p-4 space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-1.5">
                  Insights & Trends Working
                </label>
                <textarea
                  rows={3}
                  placeholder="What formats, algorithm shifts, or performance learnings are working right now?"
                  value={formInsights}
                  onChange={(e) => setFormInsights(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-sky-900 mb-1.5">
                  Betas, Rollouts & Roadmap Signals
                </label>
                <textarea
                  rows={2}
                  placeholder="Any early product trials, monetization pilots, or upcoming API/feature changes?"
                  value={formBetas}
                  onChange={(e) => setFormBetas(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#444444] mb-1.5">
                  Recommended Next Step
                </label>
                <input
                  type="text"
                  placeholder="Action item for Platform Lead or working group"
                  value={formNextStep}
                  onChange={(e) => setFormNextStep(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            <div className="rounded-xl bg-red-50/60 border border-red-200 p-4 space-y-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-red-800">
                Urgent Escalation (Bypasses Support Queue)
              </label>
              <textarea
                rows={2}
                placeholder="Flag account, monetization, distribution, or client delivery risk directly to Justin or Becca..."
                value={formEscalation}
                onChange={(e) => setFormEscalation(e.target.value)}
                className="w-full px-3.5 py-3 rounded-lg bg-white border border-red-200 text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-red-700"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl bg-[#111111] hover:bg-[#262626] active:scale-[0.99] text-[#FAF9F6] font-bold text-base flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Logging & Syncing...' : 'Submit Intel & Sync to Asana'}
            </button>
          </form>
        )}

        {activeTab === 'escalations' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white border border-[#DCD8D0] text-xs text-[#444444] space-y-1">
              <p className="font-bold text-[#111111]">Caliber Escalation Protocol</p>
              <p>1. Route in to Lead → 2. Lead engages Senior-Most Contact directly → 3. Close loop & log outcome.</p>
            </div>

            {allEscalations.map((esc) => (
              <div key={esc.id} className="p-4 rounded-xl bg-white border border-[#DCD8D0] space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${esc.color}`}>
                    {esc.platformName}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {esc.status}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#111111]">{esc.issue}</p>
                <p className="text-xs text-[#555555]">{esc.note}</p>
                <p className="text-[11px] text-[#666666] pt-1">Owner: {esc.lead}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'asana' && (
          <div className="space-y-4">
            <form onSubmit={saveAsanaConfig} className="rounded-xl bg-white border border-[#DCD8D0] p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#111111] flex items-center gap-2">
                  <Settings className="w-4 h-4 text-[#111111]" />
                  Asana Live Integration
                </h2>
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                  asanaToken && asanaProjectGid
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-[#EAE7E1] text-[#444444]'
                }`}>
                  {asanaToken && asanaProjectGid ? 'Connected' : 'Not Configured'}
                </span>
              </div>

              <p className="text-xs text-[#555555] leading-relaxed">
                Connect your <span className="font-semibold text-[#111111]">Caliber Platforms Intelligence</span> Asana project. Intake submissions create tasks routed to Justin or Becca, and pulling syncs team updates into your Monthly Report.
              </p>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#444444] mb-1.5">
                  Asana Personal Access Token (PAT)
                </label>
                <input
                  type="password"
                  placeholder="2/12084930284920..."
                  value={asanaToken}
                  onChange={(e) => setAsanaToken(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#444444] mb-1.5">
                  Asana Project GID
                </label>
                <input
                  type="text"
                  placeholder="1209876543210987"
                  value={asanaProjectGid}
                  onChange={(e) => setAsanaProjectGid(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-sm text-[#111111] placeholder-[#888888] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  className="py-3 rounded-lg bg-[#EAE7E1] hover:bg-[#DFDBD3] text-[#111111] text-xs font-semibold"
                >
                  Save Credentials
                </button>
                <button
                  type="button"
                  onClick={pullFromAsana}
                  className="py-3 rounded-lg bg-[#111111] hover:bg-[#262626] text-[#FAF9F6] text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                  Sync Now
                </button>
              </div>

              {syncMessage && (
                <p className={`text-xs font-medium ${syncStatus === 'error' ? 'text-red-700' : 'text-emerald-800'}`}>
                  {syncMessage}
                </p>
              )}
            </form>

            <div className="rounded-xl bg-white border border-[#DCD8D0] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#666666]">Signed in as</p>
                <p className="text-sm font-bold text-[#111111]">{userEmail}</p>
              </div>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#CCCCCC] text-xs font-semibold text-red-700"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Bottom iOS Tab Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-lg border-t border-[#DCD8D0] px-2 pt-2 pb-safe">
        <div className="max-w-2xl mx-auto grid grid-cols-4 gap-1">
          <button
            onClick={() => setActiveTab('report')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-lg transition ${
              activeTab === 'report' ? 'text-[#111111] font-bold' : 'text-[#777777]'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-1">Report</span>
          </button>

          <button
            onClick={() => setActiveTab('intake')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-lg transition ${
              activeTab === 'intake' ? 'text-[#111111] font-bold' : 'text-[#777777]'
            }`}
          >
            <PlusCircle className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-1">Intake</span>
          </button>

          <button
            onClick={() => setActiveTab('escalations')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-lg transition ${
              activeTab === 'escalations' ? 'text-[#111111] font-bold' : 'text-[#777777]'
            }`}
          >
            <AlertTriangle className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-1">Escalations</span>
          </button>

          <button
            onClick={() => setActiveTab('asana')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-lg transition ${
              activeTab === 'asana' ? 'text-[#111111] font-bold' : 'text-[#777777]'
            }`}
          >
            <RefreshCw className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-1">Asana Sync</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  FileText, PlusCircle, AlertTriangle, RefreshCw, ShieldCheck,
  Crown, Users, Sparkles, TrendingUp, Send, CheckCircle2,
  Copy, Check, LogOut, Calendar
} from 'lucide-react';

const ALLOWED_DOMAIN = 'caliberinc.co';
const BRAND_NAME = 'CALIBER PLATFORMS';
const PORTFOLIO_BRANDS = ['The News Movement', 'The Recount', 'Capsule', 'The Caliber Collective', 'SaySo'];

const SUPABASE_URL = 'https://tjfcgpmkrasygkgnsxti.supabase.co';
const SUPABASE_KEY = 'sb_publishable_VyA0UtUQ3bIGRgeMVtVVWQ_uSIzQmHw';

const PLATFORMS = [
  { id: 'youtube', name: 'YouTube', lead: 'Justin Goldberg', badge: 'YT', color: 'text-red-700 bg-red-50 border-red-200' },
  { id: 'linkedin', name: 'LinkedIn', lead: 'Justin Goldberg', badge: 'IN', color: 'text-sky-800 bg-sky-50 border-sky-200' },
  { id: 'meta', name: 'Meta (FB & IG)', lead: 'Justin Goldberg', badge: 'MT', color: 'text-indigo-800 bg-indigo-50 border-indigo-200' },
  { id: 'tiktok', name: 'TikTok', lead: 'Becca Hutson', badge: 'TT', color: 'text-rose-700 bg-rose-50 border-rose-200' },
  { id: 'substack', name: 'Substack', lead: 'Becca Hutson', badge: 'SB', color: 'text-orange-800 bg-orange-50 border-orange-200' },
  { id: 'beehiiv', name: 'Beehiiv', lead: 'Becca Hutson', badge: 'BH', color: 'text-amber-800 bg-amber-50 border-amber-200' },
];

const createEmptyData = () => ({
  youtube: { lastContactDate: '—', lastContactBy: 'None yet', contacts: [], insights: [], betas: [], nextSteps: 'No next steps logged yet.', escalations: [] },
  linkedin: { lastContactDate: '—', lastContactBy: 'None yet', contacts: [], insights: [], betas: [], nextSteps: 'No next steps logged yet.', escalations: [] },
  meta: { lastContactDate: '—', lastContactBy: 'None yet', contacts: [], insights: [], betas: [], nextSteps: 'No next steps logged yet.', escalations: [] },
  tiktok: { lastContactDate: '—', lastContactBy: 'None yet', contacts: [], insights: [], betas: [], nextSteps: 'No next steps logged yet.', escalations: [] },
  substack: { lastContactDate: '—', lastContactBy: 'None yet', contacts: [], insights: [], betas: [], nextSteps: 'No next steps logged yet.', escalations: [] },
  beehiiv: { lastContactDate: '—', lastContactBy: 'None yet', contacts: [], insights: [], betas: [], nextSteps: 'No next steps logged yet.', escalations: [] }
});

export default function App() {
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('caliber_user_email') || '');
  const [loginInput, setLoginInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('report');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [platformData, setPlatformData] = useState(createEmptyData);
  const [loading, setLoading] = useState(false);

  const [formPlatform, setFormPlatform] = useState('');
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
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitBanner, setSubmitBanner] = useState('');
  const [copiedReport, setCopiedReport] = useState(false);

  const fetchEntries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/platform_entries?select=*&order=created_at.asc`, {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      });
      if (!res.ok) throw new Error('Failed to fetch entries');
      const rows = await res.json();

      const rebuilt = createEmptyData();
      rows.forEach((row) => {
        const target = rebuilt[row.platform];
        const meta = PLATFORMS.find((p) => p.id === row.platform);
        if (!target || !meta) return;

        const submitterShort = (row.submitted_by || 'Team').split('@')[0];
        const labelPrefix = row.brand ? `[${row.brand}] ` : '';

        if (row.contact_date) {
          target.lastContactDate = row.contact_date;
          target.lastContactBy = `${submitterShort} (${row.brand || ''} · ${row.team || ''})`;
        }

        if (row.contact_name) {
          if (row.is_senior) {
            target.contacts = target.contacts.map((c) => ({ ...c, isSeniorMost: false }));
          }
          const existingIdx = target.contacts.findIndex(
            (c) => c.name.toLowerCase() === row.contact_name.trim().toLowerCase()
          );
          const contactObj = {
            id: `db-${row.id}`,
            name: row.contact_name.trim(),
            title: row.contact_title?.trim() || 'Platform Contact',
            team: `${row.brand || ''} · ${row.team || ''}`,
            isSeniorMost: Boolean(row.is_senior) || target.contacts.length === 0,
          };
          if (existingIdx >= 0) {
            target.contacts[existingIdx] = contactObj;
          } else {
            target.contacts.unshift(contactObj);
          }
        }

        if (row.insights) target.insights.unshift(`${labelPrefix}${row.insights}`);
        if (row.betas) target.betas.unshift(`${labelPrefix}${row.betas}`);
        if (row.next_step) target.nextSteps = row.next_step;
        if (row.escalation) {
          target.escalations.unshift({
            id: `esc-${row.id}`,
            issue: row.escalation,
            status: `Routed to ${meta.lead}`,
            note: `${row.brand || ''} · Flagged by ${row.submitted_by || 'team'} on ${row.contact_date || ''}`,
          });
        }
      });

      setPlatformData(rebuilt);
    } catch (_) {}
    setLoading(false);
  }, []);

  useEffect(() => {
    if (userEmail) {
      fetchEntries();
    }
  }, [userEmail, activeTab, fetchEntries]);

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

  const openIntakeTab = () => {
    if (selectedPlatform !== 'all') {
      setFormPlatform(selectedPlatform);
    }
    setFormError('');
    setActiveTab('intake');
  };

  const handleIntakeSubmit = async (e) => {
    e.preventDefault();
    if (!formPlatform) {
      setFormError('Please select a Platform Group above.');
      return;
    }

    setFormError('');
    setSubmitting(true);
    const platformMeta = PLATFORMS.find((p) => p.id === formPlatform);

    try {

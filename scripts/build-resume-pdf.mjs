// Builds the downloadable resume PDF from src/data/resume.ts with RenderCV
// (https://github.com/rendercv/rendercv, theme engineeringresumes). resume.ts stays the
// only source: nothing here holds resume text. Needs `uv` on the PATH.
// Any failure, or a PDF longer than one page, stops the build.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, resumeSkills, resumeProjects, experience, education, certifications } from '../src/data/resume.ts';

const RENDERCV = 'rendercv[full]==2.8';
const DEPS_AS_OF = '2026-12-29'; // freezes RenderCV's own dependencies; move it when bumping RENDERCV
const OUT = fileURLToPath(new URL('../public/Magnus_Lanoil_Resume.pdf', import.meta.url));

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function toDate(text) {
  if (/^present$/i.test(text)) return 'present';
  const [month, year] = text.split(' ');
  const index = MONTHS.indexOf(month);
  if (index < 0 || !/^\d{4}$/.test(year)) throw new Error(`Unrecognised date in resume.ts: "${text}"`);
  return `${year}-${String(index + 1).padStart(2, '0')}`;
}
function dates(range) {
  const [start, end] = range.split('–').map((s) => s.trim());
  if (!end) return { date: toDate(start) }; // a single month
  return { start_date: toDate(start), end_date: toDate(end) };
}
function username(label) {
  const link = profile.links.find((l) => l.label === label);
  if (!link) throw new Error(`No ${label} link in resume.ts`);
  return link.href.replace(/\/$/, '').split('/').pop();
}

const cv = {
  name: profile.name,
  headline: `${profile.headline} · ${profile.focus}`,
  location: profile.location,
  email: profile.email,
  social_networks: ['GitHub', 'LinkedIn'].map((network) => ({ network, username: username(network) })),
  sections: {
    Experience: experience
      .map((r) => ({ ...r, bullets: r.bullets.filter((b) => b.onResume) }))
      .map((r) => ({
        company: r.org,
        position: r.title,
        location: r.location,
        ...dates(r.dates),
        highlights: r.bullets.map((b) => b.text),
      })),
    Projects: resumeProjects.map((p) => ({ name: `**[${p.name}](${p.url})**`, ...dates(p.dates), highlights: p.bullets })),
    Skills: resumeSkills.map((g) => ({ label: g.label, details: g.items.join(', ') })),
    'Education & Certifications': [
      ...education.map((e, i) => ({ name: `**${e.degree}**, ${e.school}`, ...dates(e.dates), ...(i === education.length - 1 && { summary: certifications.join(' · ') }) })),
    ],
  },
};

const design = {
  theme: 'engineeringresumes',
  page: { size: 'us-letter', top_margin: '0.5in', bottom_margin: '0.5in', left_margin: '0.6in', right_margin: '0.6in', show_footer: false, show_top_note: false },
  typography: { alignment: 'left', font_size: { connections: '9pt' } },
  sections: { space_between_regular_entries: '0.35cm' },
  section_titles: { space_above: '0.35cm', space_below: '0.2cm' },
  header: { space_below_name: '0.4cm', space_below_headline: '0.4cm', space_below_connections: '0.4cm', connections: { space_between_connections: '0.3cm' } },
  // Bold is set per entry above, so degree and certificate lines are not bold throughout.
  templates: { normal_entry: { main_column: 'NAME\nSUMMARY\nHIGHLIGHTS' } },
};

const dir = mkdtempSync(join(tmpdir(), 'resume-pdf-'));
try {
  // JSON is valid YAML, so no YAML library is needed.
  writeFileSync(join(dir, 'resume.yaml'), JSON.stringify({ cv, design, settings: { pdf_title: `${profile.name} - Resume` } }));
  execFileSync(
    'uvx',
    ['--exclude-newer', DEPS_AS_OF, '--from', RENDERCV, 'rendercv', 'render', 'resume.yaml', '-o', 'out', '-pdf', 'out/resume.pdf', '-nomd'],
    { cwd: dir, stdio: ['ignore', 'inherit', 'inherit'] },
  );
  // RenderCV writes one PNG per page.
  const pages = readdirSync(join(dir, 'out')).filter((f) => f.endsWith('.png')).length;
  if (pages !== 1) throw new Error(`Resume PDF is ${pages} pages; it must be exactly one. Trim src/data/resume.ts.`);
  copyFileSync(join(dir, 'out', 'resume.pdf'), OUT);
  console.log('Resume PDF: 1 page, written to public/Magnus_Lanoil_Resume.pdf');
} finally {
  rmSync(dir, { recursive: true, force: true });
}

export const STATUSES = [
  { id: 'planned', label: 'Planned', color: '#FFFFFF' },
  { id: 'in-progress', label: 'In progress', color: '#FFD700' },
  { id: 'done', label: 'Done', color: '#39FF14' },
];

export const statusInfo = id => STATUSES.find(st => st.id === id) || STATUSES[0];

export const LANGUAGES = [
  'Python', 'Java', 'C#', 'JavaScript', 'C++', 'TypeScript', 'Go', 'Rust', 'Php',
  'Swift', 'Kotlin', 'Sql', 'Lua', 'Ruby', 'C', 'React-native', 'Elixir', 'html-css',
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// '2026-12-11' -> 'Dec 11, 2026', '2026-12' -> 'Dec 2026'
export function formatDate(date) {
  if (!date) return '';
  const [year, month, day] = String(date).split('-');
  if (!month) return year;
  const monthName = MONTHS[Number(month) - 1] || month;
  return day ? `${monthName} ${Number(day)}, ${year}` : `${monthName} ${year}`;
}

export function dateRange(project) {
  const start = formatDate(project.startDate);
  const end = formatDate(project.endDate);
  if (start && end) return `${start} - ${end}`;
  if (start) return `Since ${start}`;
  if (end) return end;
  return '';
}

// Most recent activity first
function latestDate(project) {
  const dates = [project.startDate, project.endDate, ...(project.updates || []).map(u => u.date)];
  return dates.filter(Boolean).sort().pop() || '';
}

export function sortProjects(projects) {
  return [...projects].sort((a, b) => latestDate(b).localeCompare(latestDate(a)));
}

export function matchesSearch(project, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const text = [project.title, project.summary, project.description, ...(project.languages || [])]
    .join(' ')
    .toLowerCase();
  return text.includes(q);
}

export function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // remove accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

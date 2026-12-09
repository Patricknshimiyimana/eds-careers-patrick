import { fetchPlaceholders } from '../../scripts/i18n.js';

/**
 * Jobs block: open positions from a sheet, with a keyword search,
 * a location filter and a department filter.
 * Content model: one cell with a link to the sheet, e.g. /en/jobs-data.json
 * Sheet columns: Role, Location, Department, Link, and optionally Summary.
 * Expand step of the team → department change: a sheet that still has the
 * old Team column keeps working, and ?team= links are still understood.
 * The filters read and write URL parameters (?q=…&location=…&department=…),
 * so the hero search and shared links open the list already filtered.
 * Variant "list": the roles only, without filters (e.g. on the home page).
 * @param {Element} block The jobs block element
 */

/**
 * Builds a labelled select with an "all" option and one option per value.
 * @param {string} name URL parameter name
 * @param {string} labelText visible label
 * @param {string} allText text of the empty option
 * @param {string[]} values option values
 * @returns {{field: HTMLLabelElement, select: HTMLSelectElement}}
 */
function buildSelect(name, labelText, allText, values) {
  const field = document.createElement('label');
  field.className = 'jobs-field';
  field.textContent = labelText;
  const select = document.createElement('select');
  select.name = name;
  const all = document.createElement('option');
  all.value = '';
  all.textContent = allText;
  select.append(all);
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
  field.append(select);
  return { field, select };
}

const unique = (jobs, key) => [...new Set(jobs.map((job) => job[key]).filter(Boolean))].sort();

export default async function decorate(block) {
  const link = block.querySelector('a');
  const source = link ? link.getAttribute('href') : block.textContent.trim();
  if (!source) return;

  let path;
  try {
    path = new URL(source, window.location.href).pathname;
  } catch {
    return;
  }
  if (!path.endsWith('.json')) return;

  let data = [];
  try {
    const resp = await fetch(path);
    if (resp.ok) ({ data = [] } = await resp.json());
  } catch {
    // no sheet: render an empty list
  }
  // Department replaces Team; fall back to Team while sheets are migrated
  const jobs = data.filter((job) => job.Role)
    .map((job) => ({ ...job, Department: job.Department || job.Team || '' }));

  const ph = await fetchPlaceholders();
  const text = (key, fallback) => ph[key] || fallback;

  // filters
  const filters = document.createElement('form');
  filters.className = 'jobs-filters';
  filters.setAttribute('role', 'search');
  filters.addEventListener('submit', (e) => e.preventDefault());

  const keywordField = document.createElement('label');
  keywordField.className = 'jobs-field jobs-field-keyword';
  keywordField.textContent = text('searchLabel', 'Role or keyword');
  const keyword = document.createElement('input');
  keyword.type = 'search';
  keyword.name = 'q';
  keyword.placeholder = text('searchPlaceholder', 'e.g. developer');
  keywordField.append(keyword);

  const location = buildSelect('location', text('filterLocation', 'Location'), text('allLocations', 'All locations'), unique(jobs, 'Location'));
  const departmentText = text('department', 'Department');
  const allDepartments = text('allDepartments', 'All departments');
  const department = buildSelect('department', departmentText, allDepartments, unique(jobs, 'Department'));
  filters.append(keywordField, location.field, department.field);

  // quick department chips with counts
  const chips = document.createElement('div');
  chips.className = 'jobs-chips';
  chips.setAttribute('role', 'group');
  chips.setAttribute('aria-label', departmentText);
  const chipValues = [['', allDepartments, jobs.length],
    ...unique(jobs, 'Department').map((d) => [d, d, jobs.filter((job) => job.Department === d).length])];
  const chipButtons = chipValues.map(([value, label, count]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.department = value;
    button.textContent = `${label} · ${count}`;
    chips.append(button);
    return button;
  });

  // list
  const ul = document.createElement('ul');
  const viewText = text('viewRole', 'View role');
  const items = jobs.map((job) => {
    const li = document.createElement('li');
    li.dataset.location = job.Location || '';
    li.dataset.department = job.Department;
    li.dataset.search = [job.Role, job.Department, job.Location, job.Summary].join(' ').toLowerCase();

    const meta = document.createElement('p');
    meta.className = 'jobs-meta';
    if (job.Department) {
      const tag = document.createElement('span');
      tag.className = 'jobs-department';
      tag.textContent = `${departmentText}: ${job.Department}`;
      meta.append(tag);
    }
    if (job.Location) {
      const tag = document.createElement('span');
      tag.className = 'jobs-location';
      tag.textContent = job.Location;
      meta.append(tag);
    }
    li.append(meta);

    const role = document.createElement('h2');
    if (job.Link) {
      const a = document.createElement('a');
      a.href = job.Link;
      a.textContent = job.Role;
      role.append(a);
    } else {
      role.textContent = job.Role;
    }
    li.append(role);

    if (job.Summary) {
      const summary = document.createElement('p');
      summary.className = 'jobs-summary';
      summary.textContent = job.Summary;
      li.append(summary);
    }

    if (job.Link) {
      const more = document.createElement('p');
      more.className = 'jobs-more';
      more.setAttribute('aria-hidden', 'true');
      more.textContent = `${viewText} →`;
      li.append(more);
    }

    ul.append(li);
    return li;
  });

  const empty = document.createElement('p');
  empty.className = 'jobs-empty';
  empty.textContent = text('noJobs', 'No open positions for this location.');

  const status = document.createElement('p');
  status.className = 'jobs-status';
  status.setAttribute('aria-live', 'polite');
  const statusText = text('showingJobs', 'Showing {0} of {1} roles');

  const apply = (updateUrl = true) => {
    const q = keyword.value.trim().toLowerCase();
    let shown = 0;
    items.forEach((li) => {
      const match = (!location.select.value || li.dataset.location === location.select.value)
        && (!department.select.value || li.dataset.department === department.select.value)
        && (!q || li.dataset.search.includes(q));
      li.hidden = !match;
      if (match) shown += 1;
    });
    empty.hidden = shown > 0;
    status.textContent = statusText.replace('{0}', shown).replace('{1}', items.length);
    chipButtons.forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.department === department.select.value);
    });

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete('team');
      const values = [['q', keyword.value.trim()], ['location', location.select.value],
        ['department', department.select.value]];
      values.forEach(([key, value]) => {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      });
      window.history.replaceState(null, '', url);
    }
  };

  // start from the URL parameters, e.g. from the hero search
  const params = new URLSearchParams(window.location.search);
  keyword.value = params.get('q') || '';
  const setIfOption = (select, value) => {
    if (value && [...select.options].some((o) => o.value === value)) select.value = value;
  };
  setIfOption(location.select, params.get('location'));
  setIfOption(department.select, params.get('department') || params.get('team'));

  keyword.addEventListener('input', () => apply());
  location.select.addEventListener('change', () => apply());
  department.select.addEventListener('change', () => apply());
  chipButtons.forEach((button) => {
    button.addEventListener('click', () => {
      department.select.value = button.dataset.department;
      apply();
    });
  });

  apply(false);
  // variant "list": a plain list of roles, e.g. on the home page
  if (block.classList.contains('list')) {
    block.replaceChildren(ul);
    return;
  }
  block.replaceChildren(filters, chips, status, ul, empty);
}

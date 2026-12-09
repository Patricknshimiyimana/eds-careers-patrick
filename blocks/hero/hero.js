import { fetchPlaceholders, getLanguage } from '../../scripts/i18n.js';

/**
 * Builds a job search form that sends the visitor to the jobs page,
 * e.g. /en/jobs?q=developer&location=Milan. The jobs block reads these parameters.
 * @param {string} action The jobs page path, taken from the hero's button link
 * @returns {Promise<HTMLFormElement>}
 */
async function buildSearch(action) {
  const lang = getLanguage();
  const ph = await fetchPlaceholders();
  const text = (key, fallback) => ph[key] || fallback;

  const form = document.createElement('form');
  form.className = 'hero-search';
  form.action = action;
  form.method = 'get';
  form.setAttribute('role', 'search');

  const keyword = document.createElement('label');
  keyword.className = 'hero-search-field';
  keyword.textContent = text('searchLabel', 'Role or keyword');
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.placeholder = text('searchPlaceholder', 'e.g. developer');
  keyword.append(input);

  const location = document.createElement('label');
  location.className = 'hero-search-field';
  location.textContent = text('filterLocation', 'Location');
  const select = document.createElement('select');
  select.name = 'location';
  const all = document.createElement('option');
  all.value = '';
  all.textContent = text('allLocations', 'All locations');
  select.append(all);
  location.append(select);

  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'button primary';
  button.textContent = text('searchButton', 'Search jobs');

  form.append(keyword, location, button);

  // fill the locations from the jobs sheet, without blocking the page
  fetch(`/${lang}/jobs-data.json`)
    .then((resp) => (resp.ok ? resp.json() : { data: [] }))
    .then(({ data = [] }) => {
      [...new Set(data.map((job) => job.Location).filter(Boolean))].sort().forEach((loc) => {
        const option = document.createElement('option');
        option.value = loc;
        option.textContent = loc;
        select.append(option);
      });
    })
    .catch(() => {});

  return form;
}

/**
 * Hero block. Default: full-width image behind the text.
 * Variant "split": text on the left, image on the right.
 * Variant "search": adds a job search form that goes to the page of the hero's button link.
 * @param {Element} block The hero block element
 */
export default async function decorate(block) {
  if (block.classList.contains('split')) {
    const content = block.querySelector(':scope > div > div');
    const picture = content?.querySelector('picture');
    if (picture) {
      const media = document.createElement('div');
      media.className = 'hero-media';
      const wrapper = picture.closest('p');
      media.append(picture);
      if (wrapper && !wrapper.textContent.trim() && !wrapper.children.length) wrapper.remove();
      content.classList.add('hero-text');
      content.after(media);
    }
  }

  if (block.classList.contains('search')) {
    const link = block.querySelector('a.button, p > strong > a');
    if (link) {
      const form = await buildSearch(new URL(link.href, window.location.href).pathname);
      const wrapper = link.closest('p');
      wrapper.before(form);
      // keep the link as a smaller text link under the search
      link.className = 'hero-link';
      wrapper.className = 'hero-link-wrapper';
    }
  }
}

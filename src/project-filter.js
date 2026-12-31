// Ignores case, accents, and the difference between straight and typographic apostrophes.
function normalize(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').replace(/[‘’]/g, "'").toLowerCase();
}

export function filterProjects(projects, { tag = 'Tous', query = '' } = {}) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return projects.filter((project) => {
    if (tag !== 'Tous' && !project.tags.includes(tag)) return false;
    if (terms.length === 0) return true;
    const searchableText = normalize(`${project.name} ${Object.values(project.description).join(' ')} ${project.tags.join(' ')}`);
    return terms.every((term) => searchableText.includes(term));
  });
}

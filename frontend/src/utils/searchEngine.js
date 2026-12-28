
export function buildSearchIndex(problems) {
  const invertedIndex = new Map();
  const problemById = new Map();
  const searchableData = new Map();

  for (const problem of problems) {
    problemById.set(problem.id, problem);

    const title = problem.title.toLowerCase();
    const tags = (problem.tags || []).map(tag => tag.toLowerCase());
    const platform = problem.platform.toLowerCase();

    const text = [title, platform, ...tags].join(" ");
    const words = new Set(text.match(/[a-z0-9]+/g) || []);

    searchableData.set(problem.id, {
      title,
      tags,
      platform,
      words
    });

    for (const word of words) {
      if (!invertedIndex.has(word)) {
        invertedIndex.set(word, new Set());
      }

      invertedIndex.get(word).add(problem.id);
    }
  }

  return { invertedIndex, problemById, searchableData };
}

export function searchProblems(query, index) {
  const normalizedQuery = query.toLowerCase().trim();
  const words = normalizedQuery.match(/[a-z0-9]+/g) || [];

  const { invertedIndex, problemById, searchableData } = index;

  if (words.length === 0) {
    return [...problemById.values()];
  }

  let candidateIds = null;

  for (const word of words) {
    const matches = new Set();

    for (const [indexedWord, ids] of invertedIndex) {
      if (indexedWord.includes(word)) {
        for (const id of ids) {
          matches.add(id);
        }
      }
    }

    if (candidateIds === null) {
      candidateIds = matches;
    } else {
      candidateIds = new Set(
        [...candidateIds].filter(id => matches.has(id))
      );
    }

    if (candidateIds.size === 0) {
      return [];
    }
  }

  const results = [];

  for (const id of candidateIds) {
    const problem = problemById.get(id);
    const data = searchableData.get(id);

    let score = 0;

    for (const word of words) {
      if (data.title === normalizedQuery) score += 20;
      else if (data.title.startsWith(word)) score += 10;
      else if (data.title.includes(word)) score += 5;

      if (data.tags.some(tag => tag === word)) score += 8;
      else if (data.tags.some(tag => tag.includes(word))) score += 4;

      if (data.platform.includes(word)) score += 2;
    }

    results.push({ problem, score });
  }

  results.sort((a, b) => b.score - a.score);

  return results.map(result => result.problem);
}

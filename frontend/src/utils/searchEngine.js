
const tokenize = (text = "") =>
    text.toLowerCase().match(/[a-z0-9]+/g) || [];

export function buildSearchIndex(problems) {
    const invertedIndex = new Map();
    const problemById = new Map();
    const searchableData = new Map();

    problems.forEach((problem, position) => {
        const id = problem.id ?? `${problem.platform}-${position}`;

        const title = String(problem.title || "").toLowerCase();
        const tags = (problem.tags || []).map(tag =>
            String(tag).toLowerCase()
        );
        const platform = String(problem.platform || "").toLowerCase();

        const tagText = tags.join(" ");
        const fullText = `${title} ${tagText} ${platform}`;

        const record = {
            ...problem,
            _searchId: id,
            _title: title,
            _tags: tags,
            _platform: platform,
            _fullText: fullText,
            _titleTokens: tokenize(title),
            _tagTokens: tokenize(tagText),
            _platformTokens: tokenize(platform)
        };

        problemById.set(id, record);
        searchableData.set(id, record);

        const uniqueTokens = new Set(tokenize(fullText));

        uniqueTokens.forEach(token => {
            if (!invertedIndex.has(token)) {
                invertedIndex.set(token, new Set());
            }

            invertedIndex.get(token).add(id);
        });
    });

    return {
        invertedIndex,
        problemById,
        searchableData
    };
}

export function searchProblems(query, index) {
    const { invertedIndex, searchableData } = index;

    if (!query || !query.trim()) {
    return Array.from(searchableData.values()).map(problem => {
        const {
            _searchId,
            _title,
            _tags,
            _platform,
            _fullText,
            _titleTokens,
            _tagTokens,
            _platformTokens,
            ...originalProblem
        } = problem;

        return originalProblem;
    });
}
    const normalizedQuery = query.toLowerCase().trim();

    // Extract quoted phrases, e.g. "binary search".
    const phrases = [];
    const remainingQuery = normalizedQuery.replace(
        /"([^"]+)"/g,
        (_, phrase) => {
            if (phrase.trim()) phrases.push(phrase.trim());
            return " ";
        }
    );

    const queryWords = tokenize(remainingQuery);
    const allProblems = Array.from(searchableData.values());

    // Quoted phrases must appear as continuous text in the title,
    // tags, or platform.
    let candidates = allProblems.filter(problem =>
        phrases.every(phrase => problem._fullText.includes(phrase))
    );

    // Every unquoted search word must also match.
    for (const word of queryWords) {
        const matchingIds = new Set();

        for (const [indexedWord, ids] of invertedIndex.entries()) {
            if (
                indexedWord === word ||
                indexedWord.startsWith(word) ||
                indexedWord.includes(word)
            ) {
                ids.forEach(id => matchingIds.add(id));
            }
        }

        candidates = candidates.filter(problem =>
            matchingIds.has(problem._searchId)
        );
    }

    // Score the remaining candidates.
    const scoredResults = candidates.map(problem => {
        let score = 0;

        const title = problem._title;
        const tags = problem._tags;
        const platform = problem._platform;

        if (title === normalizedQuery) score += 150;
        else if (title.startsWith(normalizedQuery)) score += 100;
        else if (title.includes(normalizedQuery)) score += 75;

        phrases.forEach(phrase => {
            if (title.includes(phrase)) score += 100;
            else if (tags.some(tag => tag.includes(phrase))) score += 60;
            else if (platform.includes(phrase)) score += 30;
        });

        queryWords.forEach(word => {
            if (problem._titleTokens.includes(word)) {
                score += 25;
            } else if (
                problem._titleTokens.some(token => token.includes(word))
            ) {
                score += 15;
            }

            if (problem._tagTokens.includes(word)) {
                score += 20;
            } else if (
                problem._tagTokens.some(token => token.includes(word))
            ) {
                score += 10;
            }

            if (problem._platformTokens.includes(word)) {
                score += 8;
            }
        });

        const solvedCount = Number(problem.solvedCount) || 0;
        score += Math.min(solvedCount / 10000, 5);

        return { problem, score };
    });

    scoredResults.sort((a, b) => b.score - a.score);

    // Remove internal search fields before returning results.
    return scoredResults.map(({ problem }) => {
        const {
            _searchId,
            _title,
            _tags,
            _platform,
            _fullText,
            _titleTokens,
            _tagTokens,
            _platformTokens,
            ...originalProblem
        } = problem;

        return originalProblem;
    });
}


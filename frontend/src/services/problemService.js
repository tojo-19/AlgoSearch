
const API_URL = "http://localhost:5050";

// Fetch Codeforces problems from our backend.
export async function fetchCodeforcesProblems() {
  const response = await fetch(`${API_URL}/api/problems/codeforces`);

  if (!response.ok) {
    throw new Error("Could not fetch Codeforces problems");
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error("Codeforces API returned an error");
  }

  return data.problems;
}
export async function fetchAtCoderProblems() {
  const response = await fetch(`${API_URL}/api/problems/atcoder`);

  if (!response.ok) {
    throw new Error("Could not fetch AtCoder problems");
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error("AtCoder API returned an error");
  }

  return data.problems;
}


// Combine sample data and live platform data.
export async function fetchAllProblems(sampleProblems) {
  const errors = [];

  // Start with curated sample data.
  let combined = [...sampleProblems];

  // Fetch each platform independently.
  const sources = [
    {
      name: "Codeforces",
      fetch: fetchCodeforcesProblems
    },
    {
      name: "AtCoder",
      fetch: fetchAtCoderProblems
    }
  ];

  const results = await Promise.all(
    sources.map(async source => {
      try {
        return await source.fetch();
      } catch (error) {
        console.error(`${source.name} loading error:`, error);
        errors.push(`Could not load ${source.name} problems.`);
        return [];
      }
    })
  );

  for (const problems of results) {
    combined.push(...problems);
  }

  // Remove duplicate records.
  const uniqueProblems = Array.from(
    new Map(
      combined.map(problem => {
        const key =
          problem.platform === "Codeforces"
            ? problem.id.toLowerCase().replace(/-/g, "")
            : `${problem.platform}:${problem.id}`;

        return [key, problem];
      })
    ).values()
  );

  return {
    problems: uniqueProblems,
    errors
  };
}

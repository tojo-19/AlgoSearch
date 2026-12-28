
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5050;

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Test endpoint
app.get("/", (req, res) => {
    res.json({
        message: "AlgoSearch backend is running!"
    });
});

// Codeforces problem endpoint
app.get("/api/problems/codeforces", async (req, res) => {

    try {

        const response = await fetch(
            "https://codeforces.com/api/problemset.problems"
        );

        if (!response.ok) {
            throw new Error("Codeforces API request failed");
        }

        const data = await response.json();

        if (data.status !== "OK") {
            throw new Error("Invalid Codeforces API response");
        }

        const problems = data.result.problems;
        const statistics = data.result.problemStatistics;

        const formattedProblems = problems.map((problem, index) => {

            const stat = statistics[index];

            return {
                id: `cf-${problem.contestId}-${problem.index}`,

                title: problem.name,

                platform: "Codeforces",

                rating: problem.rating ?? null,

                difficulty:
  problem.rating == null
    ? "Unknown"
    : problem.rating < 1200
    ? "Easy"
    : problem.rating < 1600
    ? "Medium"
    : "Difficult",

                tags: problem.tags || [],

                solvedCount: stat?.solvedCount ?? 0,

                url: `https://codeforces.com/problemset/problem/${problem.contestId}/${problem.index}`
            };
        });

        res.json({
            success: true,
            count: formattedProblems.length,
            problems: formattedProblems
        });

    } catch (error) {

        console.error("Codeforces integration error:", error);

        res.status(502).json({
            success: false,
            message: "Unable to retrieve Codeforces problems."
        });
    }
});
// Fetch AtCoder problem data from the community-maintained dataset.
let atcoderCache = null;
let atcoderCacheTime = 0;

app.get("/api/problems/atcoder", async (req, res) => {
  try {
    const now = Date.now();

    // Keep the result for one hour to avoid repeated requests.
    if (atcoderCache && now - atcoderCacheTime < 60 * 60 * 1000) {
      return res.json({
        success: true,
        count: atcoderCache.length,
        problems: atcoderCache
      });
    }

    const response = await fetch(
      "https://kenkoooo.com/atcoder/resources/problems.json"
    );

    if (!response.ok) {
      throw new Error("AtCoder dataset request failed");
    }

    const data = await response.json();

    const formattedProblems = data.map(problem => ({
      id: `atcoder-${problem.id}`,
      title: problem.title || problem.name || problem.id,
      platform: "AtCoder",
      rating: null,
      difficulty: "Unknown",
      tags: [],
      url: `https://atcoder.jp/contests/${problem.contest_id}/tasks/${problem.id}`
    }));

    atcoderCache = formattedProblems;
    atcoderCacheTime = now;

    res.json({
      success: true,
      count: formattedProblems.length,
      problems: formattedProblems
    });
  } catch (error) {
    console.error("AtCoder integration error:", error);

    res.status(502).json({
      success: false,
      message: "Unable to retrieve AtCoder problems."
    });
  }
});

app.listen(PORT, () => {
    console.log(`AlgoSearch backend running at http://localhost:${PORT}`);
});

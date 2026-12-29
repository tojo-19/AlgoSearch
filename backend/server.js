
import express from "express";
import cors from "cors";
import * as cheerio from "cheerio";

const app = express();
const PORT = 5050;

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// ==============================
// Cache
// ==============================

let atcoderProblemCache = null;
let atcoderProblemCacheTime = 0;

let contestCache = {
    data: null,
    errors: [],
    timestamp: 0
};

// ==============================
// Test Endpoint
// ==============================

app.get("/", (req, res) => {
    res.json({
        message: "AlgoSearch backend is running!"
    });
});

// ==============================
// Codeforces Problems
// ==============================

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
        console.error("Codeforces problem error:", error);

        res.status(502).json({
            success: false,
            message: "Unable to retrieve Codeforces problems."
        });
    }
});

// ==============================
// AtCoder Problems
// ==============================

app.get("/api/problems/atcoder", async (req, res) => {
    try {
        const now = Date.now();

        if (
            atcoderProblemCache &&
            now - atcoderProblemCacheTime < 60 * 60 * 1000
        ) {
            return res.json({
                success: true,
                count: atcoderProblemCache.length,
                problems: atcoderProblemCache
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

        atcoderProblemCache = formattedProblems;
        atcoderProblemCacheTime = now;

        res.json({
            success: true,
            count: formattedProblems.length,
            problems: formattedProblems
        });

    } catch (error) {
        console.error("AtCoder problem error:", error);

        res.status(502).json({
            success: false,
            message: "Unable to retrieve AtCoder problems."
        });
    }
});

// ==============================
// Upcoming Contests
// ==============================

app.get("/api/contests", async (req, res) => {
    const now = Date.now();

    // Return cached data for 5 minutes
    if (
        contestCache.data &&
        now - contestCache.timestamp < 5 * 60 * 1000
    ) {
        return res.json({
            success: true,
            contests: contestCache.data,
            errors: contestCache.errors,
            cached: true
        });
    }

    const contests = [];
    const errors = [];

    // Fetch Codeforces and AtCoder independently
    const [cfResult, atcoderResult] = await Promise.allSettled([
        fetch("https://codeforces.com/api/contest.list")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Codeforces request failed");
                }

                return response.json();
            }),

        fetch("https://atcoder.jp/contests/?lang=en", {
            headers: {
                "User-Agent": "AlgoSearch/1.0"
            }
        }).then(response => {
            if (!response.ok) {
                throw new Error("AtCoder request failed");
            }

            return response.text();
        })
    ]);

    // ------------------------------
    // Codeforces Contests
    // ------------------------------

    if (
        cfResult.status === "fulfilled" &&
        cfResult.value.status === "OK"
    ) {
        const codeforcesContests = cfResult.value.result
            .filter(contest =>
                contest.phase === "BEFORE" &&
                Number.isFinite(contest.startTimeSeconds)
            )
            .map(contest => ({
                id: `cf-${contest.id}`,
                name: contest.name,
                platform: "Codeforces",

                startTime: new Date(
                    contest.startTimeSeconds * 1000
                ).toISOString(),

                durationSeconds: contest.durationSeconds,

                url: `https://codeforces.com/contest/${contest.id}`
            }));

        contests.push(...codeforcesContests);

    } else {
        console.error("Codeforces contest error:", cfResult.reason);
        errors.push("Could not load Codeforces contests.");
    }

    // ------------------------------
    // AtCoder Contests
    // ------------------------------

    if (atcoderResult.status === "fulfilled") {
        try {
            const $ = cheerio.load(atcoderResult.value);

            const atcoderContests = [];

            $("#contest-table-upcoming tbody tr").each(
                (index, element) => {
                    const cells = $(element).find("td");

                    const timeText = cells.eq(0).text().trim();

                    const contestLink = cells.eq(1)
                        .find('a[href*="/contests/"]')
                        .first();

                    const name = contestLink.text().trim();
                    const href = contestLink.attr("href");
                    const durationText = cells.eq(2).text().trim();

                    if (!timeText || !name || !href) {
                        return;
                    }

                    // Parse the timestamp, including its timezone.
                    const startDate = new Date(
                        timeText.replace(
                            /([+-]\d{2})(\d{2})$/,
                            "$1:$2"
                        )
                    );

                    if (Number.isNaN(startDate.getTime())) {
                        console.log("Skipped invalid AtCoder date:", timeText);
                        return;
                    }

                    // Ignore contests that have already started.
                    if (startDate.getTime() <= now) {
                        return;
                    }

                    const durationMatch = durationText.match(
                        /^(\d+):(\d{2})$/
                    );

                    if (!durationMatch) {
                        console.log(
                            "Skipped invalid AtCoder duration:",
                            durationText
                        );
                        return;
                    }

                    const hours = Number(durationMatch[1]);
                    const minutes = Number(durationMatch[2]);

                    const durationSeconds =
                        hours * 3600 + minutes * 60;

                    const contestId = href
                        .split("/")
                        .filter(Boolean)
                        .pop();

                    atcoderContests.push({
                        id: `at-${contestId}`,
                        name,
                        platform: "AtCoder",
                        startTime: startDate.toISOString(),
                        durationSeconds,
                        url: `https://atcoder.jp/contests/${contestId}`
                    });
                }
            );

            console.log(
                `AtCoder upcoming contests found: ${atcoderContests.length}`
            );

            contests.push(...atcoderContests);

        } catch (error) {
            console.error("AtCoder parsing error:", error);
            errors.push("Could not process AtCoder contests.");
        }

    } else {
        console.error(
            "AtCoder request error:",
            atcoderResult.reason
        );

        errors.push("Could not load AtCoder contests.");
    }

    // ------------------------------
    // Remove Duplicates and Sort
    // ------------------------------

    const uniqueContests = Array.from(
        new Map(
            contests.map(contest => [contest.id, contest])
        ).values()
    );

    uniqueContests.sort(
        (a, b) =>
            new Date(a.startTime).getTime() -
            new Date(b.startTime).getTime()
    );

    // Save cache
    contestCache = {
        data: uniqueContests,
        errors,
        timestamp: now
    };

    res.json({
        success: true,
        count: uniqueContests.length,
        contests: uniqueContests,
        errors,
        cached: false
    });
});

// ==============================
// Start Backend
// ==============================

app.listen(PORT, () => {
    console.log(
        `AlgoSearch backend running at http://localhost:${PORT}`
    );
});


import { useState, useEffect, useMemo } from "react";

import ICPCArchive from "./pages/ICPCArchive";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import ProblemCard from "./components/ProblemCard";
import Contests from "./pages/Contests";
import Hackathons from "./pages/Hackathons";

import sampleProblems from "./data/problems";
import icpcProblems from "./data/icpcProblems";

import {
    buildSearchIndex,
    searchProblems
} from "./utils/searchEngine";

import { fetchAllProblems } from "./services/problemService";

import "./App.css";

function App() {

    // ==============================
    // 1. STATE MANAGEMENT
    // ==============================

    const [theme, setTheme] = useState("light");

    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");

    const [difficulty, setDifficulty] = useState("All");
    const [platform, setPlatform] = useState("All");

    const [sortBy, setSortBy] = useState("relevance");
    const [visibleCount, setVisibleCount] = useState(30);

    const [problems, setProblems] = useState(sampleProblems);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==============================
    // 2. FETCH ALL AVAILABLE PROBLEMS
    // ==============================

    useEffect(() => {
        async function loadProblems() {
            try {
                setLoading(true);

                const result = await fetchAllProblems([
                    ...sampleProblems,

                    ...icpcProblems.map(problem => ({
                        ...problem,
                        platform: "ICPC",
                        rating: null,
                        difficulty: "Unknown"
                    }))
                ]);

                setProblems(result.problems);
                setError(result.errors.join(" "));

            } catch (err) {
                console.error("Problem loading error:", err);
                setError("Unable to load problems.");

            } finally {
                setLoading(false);
            }
        }

        loadProblems();
    }, []);


    // ==============================
    // 3. DEBOUNCE SEARCH QUERY
    // ==============================

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query);
        }, 200);

        return () => clearTimeout(timer);

    }, [query]);


    // ==============================
    // 4. BUILD SEARCH INDEX
    // ==============================

    const searchIndex = useMemo(() => {
        return buildSearchIndex(problems);
    }, [problems]);


    // ==============================
    // 5. THEME SWITCHING
    // ==============================

    function toggleTheme() {
        setTheme(
            theme === "light" ? "dark" : "light"
        );
    }


    // ==============================
    // 6. SEARCH PROBLEMS
    // ==============================

    const searchedProblems = useMemo(() => {
        return searchProblems(
            debouncedQuery,
            searchIndex
        );
    }, [debouncedQuery, searchIndex]);


    // ==============================
    // 7. AUTOCOMPLETE SUGGESTIONS
    // ==============================

    const suggestions = useMemo(() => {
        if (!debouncedQuery.trim()) {
            return [];
        }

        return searchProblems(
            debouncedQuery,
            searchIndex
        ).slice(0, 6);

    }, [debouncedQuery, searchIndex]);


    // ==============================
    // 8. APPLY FILTERS
    // ==============================

    const filteredProblems = useMemo(() => {
        return searchedProblems.filter(problem => {

            const difficultyMatch =
                difficulty === "All" ||
                problem.difficulty === difficulty;

            const platformMatch =
                platform === "All" ||
                problem.platform === platform;

            return difficultyMatch && platformMatch;

        });

    }, [searchedProblems, difficulty, platform]);


    // ==============================
    // 9. SORT PROBLEMS
    // ==============================

    const sortedProblems = useMemo(() => {

        const results = [...filteredProblems];

        const difficultyOrder = {
            Easy: 1,
            Medium: 2,
            Difficult: 3,
            Unknown: 4
        };

        switch (sortBy) {

            case "rating-asc":
                results.sort((a, b) => {
                    if (a.rating == null) return 1;
                    if (b.rating == null) return -1;
                    return a.rating - b.rating;
                });
                break;

            case "rating-desc":
                results.sort((a, b) => {
                    if (a.rating == null) return 1;
                    if (b.rating == null) return -1;
                    return b.rating - a.rating;
                });
                break;

            case "most-solved":
                results.sort((a, b) => {
                    return (b.solvedCount || 0) -
                        (a.solvedCount || 0);
                });
                break;

            case "difficulty-asc":
                results.sort((a, b) => {
                    return (
                        (difficultyOrder[a.difficulty] || 4) -
                        (difficultyOrder[b.difficulty] || 4)
                    );
                });
                break;

            case "difficulty-desc":
                results.sort((a, b) => {
                    return (
                        (difficultyOrder[b.difficulty] || 4) -
                        (difficultyOrder[a.difficulty] || 4)
                    );
                });
                break;

            case "relevance":
            default:
                break;
        }

        return results;

    }, [filteredProblems, sortBy]);


    // ==============================
    // 10. RESET VISIBLE COUNT
    // ==============================

    useEffect(() => {
        setVisibleCount(30);
    }, [filteredProblems, sortBy]);


    // ==============================
    // 11. DISPLAYED PROBLEMS
    // ==============================

    const displayedProblems = useMemo(() => {
        return sortedProblems.slice(0, visibleCount);
    }, [sortedProblems, visibleCount]);


    // ==============================
    // 12. RENDER UI
    // ==============================

    return (

        <div className={`app ${theme}`}>

            <Navbar
                theme={theme}
                onToggleTheme={toggleTheme}
            />

            <main>

                <section className="hero">

                    <h1>Find Your Next DSA Challenge</h1>

                    <p>
                        Search competitive programming problems
                        across multiple platforms.
                    </p>

                    <SearchBar
                        query={query}
                        setQuery={setQuery}
                        suggestions={suggestions}
                    />

                </section>


                <section className="problem-section" id="problems">

                    <h2>Explore Problems</h2>

                    <Filters
                        difficulty={difficulty}
                        setDifficulty={setDifficulty}
                        platform={platform}
                        setPlatform={setPlatform}
                    />


                    {/* Sorting */}

                    <div className="sorting-container">

                        <label htmlFor="sort-problems">
                            Sort by:
                        </label>

                        <select
                            id="sort-problems"
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                        >
                            <option value="relevance">Relevance</option>
                            <option value="rating-asc">Rating: Low to High</option>
                            <option value="rating-desc">Rating: High to Low</option>
                            <option value="most-solved">Most Solved</option>
                            <option value="difficulty-asc">Difficulty: Easy to Hard</option>
                            <option value="difficulty-desc">Difficulty: Hard to Easy</option>
                        </select>

                    </div>


                    <h2>Problem Results</h2>

                    {loading && (
                        <p>Loading problems from available platforms...</p>
                    )}

                    {error && (
                        <p>{error}</p>
                    )}

                    {!loading && (
                        <p>
                            Showing {displayedProblems.length} of{" "}
                            {sortedProblems.length} matching problems.
                        </p>
                    )}


                    {/* Problem Cards */}

                    <div className="problem-grid">

                        {displayedProblems.map(problem => (

                            <ProblemCard
                                key={problem.id}
                                problem={problem}
                            />

                        ))}

                    </div>


                    {/* Load More Button */}

                    {!loading &&
                        displayedProblems.length < sortedProblems.length && (
                            <div className="load-more-container">

                                <button
                                    onClick={() =>
                                        setVisibleCount(count => count + 30)
                                    }
                                >
                                    Load More Problems
                                </button>

                            </div>
                        )
                    }


                    {!loading && sortedProblems.length === 0 && (
                        <p>No matching problems found.</p>
                    )}

                </section>


                {/* Other Pages */}

                <ICPCArchive />
                <Contests />
                <Hackathons />

            </main>

        </div>
    );
}

export default App;


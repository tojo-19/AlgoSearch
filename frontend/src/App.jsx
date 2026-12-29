
import { useState, useEffect, useMemo } from "react";
import ICPCArchive from "./pages/ICPCArchive";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import ProblemCard from "./components/ProblemCard";
import Contests from "./pages/Contests";
import sampleProblems from "./data/problems";
import icpcProblems from "./data/icpcProblems";
import Hackathons from "./pages/Hackathons";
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

    const [problems, setProblems] = useState(sampleProblems);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // FETCH ALL AVAILABLE PROBLEMS
    
useEffect(() => {
    async function loadProblems() {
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

        setLoading(false);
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

    // Generate autocomplete suggestions.
const suggestions = useMemo(() => {
    if (!debouncedQuery.trim()) {
        return [];
    }

    return searchProblems(debouncedQuery, searchIndex).slice(0, 6);
}, [debouncedQuery, searchIndex]);


    // ==============================
    // 7. APPLY FILTERS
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
    // 8. LIMIT DISPLAYED RESULTS
    // ==============================

    const displayedProblems = useMemo(() => {

        return filteredProblems.slice(0, 30);

    }, [filteredProblems]);


    // ==============================
    // 9. RENDER UI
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

                    <h2>Problem Results</h2>

                    {loading && (
                        <p>Loading Codeforces problems...</p>
                    )}

                    {error && (
                        <p>{error}</p>
                    )}

                    {!loading && (
                        <p>
                            Showing {filteredProblems.length} problems
                            across all platforms.
                        </p>
                    )}

                    <div className="problem-grid">

                        {displayedProblems.map(problem => (

                            <ProblemCard
                                key={problem.id}
                                problem={problem}
                            />

                        ))}

                    </div>

                    {!loading && filteredProblems.length === 0 && (
                        <p>No matching problems found.</p>
                    )}

                </section>

                <ICPCArchive />
                <Contests />
                <Hackathons />
            </main>

        </div>
    );
}

export default App;

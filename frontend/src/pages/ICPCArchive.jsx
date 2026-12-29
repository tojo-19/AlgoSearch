
import { useState, useMemo } from "react";
import icpcContests from "../data/icpcContests";
import icpcProblems from "../data/icpcProblems";

function ICPCArchive() {
    const [year, setYear] = useState("All");
    const [contestType, setContestType] = useState("All");
    const [search, setSearch] = useState("");

    const [problemSearch, setProblemSearch] = useState("");
    const [problemYear, setProblemYear] = useState("All");
    const [problemContest, setProblemContest] = useState("All");

    const filteredContests = useMemo(() => {
        return icpcContests.filter(contest => {
            const yearMatch =
                year === "All" || contest.year.toString() === year;

            const typeMatch =
                contestType === "All" || contest.type === contestType;

            const searchMatch =
                `${contest.name} ${contest.year} ${contest.region}`
                    .toLowerCase()
                    .includes(search.toLowerCase().trim());

            return yearMatch && typeMatch && searchMatch;
        });
    }, [year, contestType, search]);

    const problemYears = useMemo(() => {
        return [...new Set(icpcProblems.map(problem => problem.year))]
            .sort((a, b) => b - a);
    }, []);

    const problemContests = useMemo(() => {
        return [...new Set(icpcProblems.map(problem => problem.contest))];
    }, []);

    const filteredProblems = useMemo(() => {
        return icpcProblems.filter(problem => {
            const query = problemSearch.toLowerCase().trim();

            const searchMatch =
                `${problem.title} ${problem.letter} ${problem.contest} ${problem.year}`
                    .toLowerCase()
                    .includes(query);

            const yearMatch =
                problemYear === "All" ||
                problem.year.toString() === problemYear;

            const contestMatch =
                problemContest === "All" ||
                problem.contest === problemContest;

            return searchMatch && yearMatch && contestMatch;
        });
    }, [problemSearch, problemYear, problemContest]);

    return (
        <section className="icpc-section" id="icpc">

            <div className="icpc-header">
                <h1>ICPC Problem Archive</h1>
                <p>
                    Explore problems from historical ICPC World Finals
                    and Regional contests.
                </p>
            </div>

            {/* Contest Catalogue */}
            <div className="icpc-filters">
                <input
                    type="text"
                    placeholder="Search contests or years..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={year}
                    onChange={e => setYear(e.target.value)}
                >
                    <option value="All">All Years</option>
                    {[...new Set(icpcContests.map(c => c.year))]
                        .sort((a, b) => b - a)
                        .map(y => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                </select>

                <select
                    value={contestType}
                    onChange={e => setContestType(e.target.value)}
                >
                    <option value="All">All Contest Types</option>
                    <option value="World Finals">World Finals</option>
                    <option value="Regional">Regional</option>
                </select>
            </div>

            <div className="icpc-results">
                <h2>Available Contests</h2>
                <p>{filteredContests.length} contests found</p>

                <div className="icpc-grid">
                    {filteredContests.map(contest => (
                        <div className="icpc-card" key={contest.id}>
                            <span className="icpc-year">{contest.year}</span>
                            <h3>{contest.name}</h3>
                            <p>{contest.region}</p>

                            <div className="icpc-card-details">
                                <span>{contest.problemCount} Problems</span>
                                <span>{contest.type}</span>
                            </div>

                            <a href={contest.url} target="_blank" rel="noopener noreferrer">
                                Explore Problems →
                            </a>
                        </div>
                    ))}
                </div>

                {filteredContests.length === 0 && (
                    <p>No matching contests found.</p>
                )}
            </div>

            {/* Individual Problems */}
            <div className="icpc-problem-section">
                <h2>Individual Problems</h2>
                <p>Search and filter individual ICPC problems.</p>

                <div className="icpc-filters">
                    <input
                        type="text"
                        placeholder="Search problem title or letter..."
                        value={problemSearch}
                        onChange={e => setProblemSearch(e.target.value)}
                    />

                    <select
                        value={problemYear}
                        onChange={e => setProblemYear(e.target.value)}
                    >
                        <option value="All">All Years</option>
                        {problemYears.map(y => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>

                    <select
                        value={problemContest}
                        onChange={e => setProblemContest(e.target.value)}
                    >
                        <option value="All">All Contests</option>
                        {problemContests.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <p>{filteredProblems.length} problems found</p>

                <div className="icpc-grid">
                    {filteredProblems.map(problem => (
                        <div className="icpc-card" key={problem.id}>
                            <span className="icpc-year">
                                {problem.year} · Problem {problem.letter}
                            </span>

                            <h3>{problem.title}</h3>
                            <p>{problem.contest}</p>

                            <a
                                href={problem.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Problem →
                            </a>
                        </div>
                    ))}
                </div>

                {filteredProblems.length === 0 && (
                    <p>No matching ICPC problems found.</p>
                )}
            </div>

        </section>
    );
}

export default ICPCArchive;

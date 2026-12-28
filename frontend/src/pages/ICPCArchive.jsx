
import { useState, useMemo } from "react";
import icpcContests from "../data/icpcContests";

function ICPCArchive() {
    const [year, setYear] = useState("All");
    const [contestType, setContestType] = useState("All");
    const [search, setSearch] = useState("");

    const filteredContests = useMemo(() => {
        return icpcContests.filter(contest => {
            const yearMatch =
                year === "All" || contest.year.toString() === year;

            const typeMatch =
                contestType === "All" || contest.type === contestType;

            const searchMatch =
                `${contest.name} ${contest.year} ${contest.region}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            return yearMatch && typeMatch && searchMatch;
        });
    }, [year, contestType, search]);

    return (
        <section className="icpc-section" id="icpc">
            <div className="icpc-header">
                <h1>ICPC Problem Archive</h1>
                <p>
                    Explore problems from historical ICPC World Finals
                    and Regional contests.
                </p>
            </div>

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
                    {icpcContests.map(contest => (
                        <option key={contest.id} value={contest.year}>
                            {contest.year}
                        </option>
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
                            <span className="icpc-year">
                                {contest.year}
                            </span>

                            <h3>{contest.name}</h3>

                            <p>{contest.region}</p>

                            <div className="icpc-card-details">
                                <span>{contest.problemCount} Problems</span>
                                <span>{contest.type}</span>
                            </div>

                            <a
                                href={contest.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Explore Problems →
                            </a>
                        </div>
                    ))}
                </div>

                {filteredContests.length === 0 && (
                    <p>No matching contests found.</p>
                )}
            </div>
        </section>
    );
}

export default ICPCArchive;


import { useEffect, useState } from "react";
import { fetchUpcomingContests } from "../services/contestService";

function formatCountdown(startTime, now) {
    const difference = new Date(startTime).getTime() - now;

    if (difference <= 0) return "Starting now";

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor((difference / 1000) % 60);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours === 0) return `${minutes} minutes`;

    return minutes === 0
        ? `${hours} hours`
        : `${hours}h ${minutes}m`;
}

function Contests() {
    const [contests, setContests] = useState([]);
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [platform, setPlatform] = useState("All");
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        let active = true;

        async function loadContests() {
            try {
                const data = await fetchUpcomingContests();

                if (active) {
                    setContests(data.contests);
                    setErrors(data.errors);
                }
            } catch (err) {
                if (active) setError(err.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        loadContests();

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const filteredContests = contests.filter(contest =>
        platform === "All" || contest.platform === platform
    );

    return (
        <section className="contests-section" id="contests">
            <div className="contests-header">
                <h1>Upcoming Contests</h1>
                <p>
                    Stay updated with upcoming competitive programming
                    contests.
                </p>
            </div>

            <div className="contest-filters">
                <select
                    value={platform}
                    onChange={e => setPlatform(e.target.value)}
                >
                    <option value="All">All Platforms</option>
                    <option value="Codeforces">Codeforces</option>
                    <option value="AtCoder">AtCoder</option>
                </select>
            </div>

            {loading && (
                <p className="contest-status">Loading contests...</p>
            )}

            {error && (
                <p className="contest-error">{error}</p>
            )}

            {!loading && !error && (
                <>
                    {errors.map(message => (
                        <p className="contest-warning" key={message}>
                            {message}
                        </p>
                    ))}

                    <p className="contest-count">
                        {filteredContests.length} upcoming contests found
                    </p>

                    <div className="contest-grid">
                        {filteredContests.map(contest => (
                            <article className="contest-card" key={contest.id}>
                                <span className="contest-platform">
                                    {contest.platform}
                                </span>

                                <h3>{contest.name}</h3>

                                <p>
                                    <strong>Starts:</strong>{" "}
                                    {new Date(contest.startTime).toLocaleString()}
                                </p>

                                <p>
                                    <strong>Duration:</strong>{" "}
                                    {formatDuration(contest.durationSeconds)}
                                </p>

                                <p className="contest-countdown">
                                    <strong>Begins in:</strong>{" "}
                                    {formatCountdown(contest.startTime, now)}
                                </p>

                                <a
                                    href={contest.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Visit Contest →
                                </a>
                            </article>
                        ))}
                    </div>

                    {filteredContests.length === 0 && (
                        <p className="contest-status">
                            No upcoming contests found for this platform.
                        </p>
                    )}
                </>
            )}
        </section>
    );
}

export default Contests;

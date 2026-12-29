
import { useMemo, useState } from "react";
import hackathons from "../data/hackathons";

function formatDate(date) {
    if (!date) return "Not published";

    return new Date(`${date}T12:00:00`).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

function getStatus(hackathon) {
    const today = new Date().toISOString().slice(0, 10);

    if (hackathon.endDate < today) return "Ended";
    if (hackathon.startDate <= today) return "Ongoing";
    return "Upcoming";
}

function Hackathons() {
    const [search, setSearch] = useState("");
    const [platform, setPlatform] = useState("All");
    const [mode, setMode] = useState("All");
    const [status, setStatus] = useState("All");

    const filteredHackathons = useMemo(() => {
        return hackathons.filter(event => {
            const query = search.toLowerCase().trim();

            const searchMatch = [
                event.name,
                event.organizer,
                event.location,
                event.platform
            ].join(" ").toLowerCase().includes(query);

            const platformMatch =
                platform === "All" || event.platform === platform;

            const modeMatch =
                mode === "All" || event.mode === mode;

            const statusMatch =
                status === "All" || getStatus(event) === status;

            return (
                searchMatch &&
                platformMatch &&
                modeMatch &&
                statusMatch
            );
        }).sort((a, b) => a.startDate.localeCompare(b.startDate));
    }, [search, platform, mode, status]);

    return (
        <section className="hackathons-section" id="hackathons">

            <div className="hackathons-header">
                <h1>Hackathons</h1>
                <p>
                    Discover upcoming hackathons, build projects,
                    collaborate and compete.
                </p>
            </div>

            {/* Search and Filters */}
            <div className="hackathon-filters">

                <input
                    type="text"
                    placeholder="Search hackathons or organizers..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={platform}
                    onChange={e => setPlatform(e.target.value)}
                >
                    <option value="All">All Platforms</option>
                    <option value="Devpost">Devpost</option>
                    <option value="Unstop">Unstop</option>
                </select>

                <select
                    value={mode}
                    onChange={e => setMode(e.target.value)}
                >
                    <option value="All">All Modes</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Hybrid">Hybrid</option>
                </select>

                <select
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Ended">Ended</option>
                </select>

            </div>

            <p className="hackathon-count">
                {filteredHackathons.length} hackathons found
            </p>

            {/* Hackathon Cards */}
            <div className="hackathon-grid">

                {filteredHackathons.map(event => (
                    <article className="hackathon-card" key={event.id}>

                        <div className="hackathon-card-top">
                            <span className="hackathon-platform">
                                {event.platform}
                            </span>

                            <span className={`hackathon-status ${getStatus(event).toLowerCase()}`}>
                                {getStatus(event)}
                            </span>
                        </div>

                        <h3>{event.name}</h3>

                        <p className="hackathon-organizer">
                            Organized by {event.organizer}
                        </p>

                        <div className="hackathon-details">
                            <p>
                                <strong>Mode:</strong> {event.mode}
                            </p>

                            <p>
                                <strong>Location:</strong> {event.location}
                            </p>

                            <p>
                                <strong>Event:</strong>{" "}
                                {formatDate(event.startDate)}
                                {" – "}
                                {formatDate(event.endDate)}
                            </p>

                            <p>
                                <strong>Registration deadline:</strong>{" "}
                                {formatDate(event.registrationDeadline)}
                            </p>

                            <p>
                                <strong>Prize:</strong> {event.prize}
                            </p>
                        </div>

                        <a
                            href={event.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Hackathon →
                        </a>

                    </article>
                ))}

            </div>

            {filteredHackathons.length === 0 && (
                <p className="hackathon-empty">
                    No matching hackathons found.
                </p>
            )}

            <p className="hackathon-disclaimer">
                Listings are curated from organizer pages.
                Always verify deadlines and eligibility before registering.
            </p>

        </section>
    );
}

export default Hackathons;

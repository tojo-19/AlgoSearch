
import { useState, useEffect } from "react";

function SearchBar({ query, setQuery, suggestions }) {
    const [activeIndex, setActiveIndex] = useState(-1);
    const [isOpen, setIsOpen] = useState(true);

    useEffect(() => {
        setActiveIndex(-1);
        setIsOpen(true);
    }, [query]);

    function handleSubmit(event) {
        event.preventDefault();

        if (activeIndex >= 0 && suggestions[activeIndex]) {
            window.open(
                suggestions[activeIndex].url,
                "_blank",
                "noopener,noreferrer"
            );
        }
    }

    function handleKeyDown(event) {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setIsOpen(true);

            setActiveIndex(current =>
                current < suggestions.length - 1 ? current + 1 : 0
            );
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            setIsOpen(true);

            setActiveIndex(current =>
                current > 0 ? current - 1 : suggestions.length - 1
            );
        }

        if (event.key === "Escape") {
            setIsOpen(false);
            setActiveIndex(-1);
        }
    }

    function handleChange(event) {
        setQuery(event.target.value);
        setActiveIndex(-1);
        setIsOpen(true);
    }

    return (
        <form className="search-box" onSubmit={handleSubmit}>
            <div className="search-input-wrapper">
                <input
                    type="text"
                    value={query}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setIsOpen(true)}
                    placeholder="Search DP, Graphs, Trees, Two Sum..."
                    autoComplete="off"
                />

                {isOpen && query.trim() !== "" && suggestions.length > 0 && (
                    <div className="suggestions-list">
                        {suggestions.map((problem, index) => (
                            <a
                                className={`suggestion-item ${
                                    activeIndex === index ? "active" : ""
                                }`}
                                key={problem.id}
                                href={problem.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onMouseEnter={() => setActiveIndex(index)}
                            >
                                <div className="suggestion-info">
                                    <span className="suggestion-title">
                                        {problem.title}
                                    </span>

                                    <span className="suggestion-platform">
                                        {problem.platform}
                                    </span>
                                </div>

                                <span
                                    className={`suggestion-difficulty ${problem.difficulty.toLowerCase()}`}
                                >
                                    {problem.difficulty}
                                </span>
                            </a>
                        ))}
                    </div>
                )}

                {isOpen && query.trim() !== "" && suggestions.length === 0 && (
                    <div className="suggestions-list no-suggestions">
                        No matching problems found.
                    </div>
                )}
            </div>

            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;


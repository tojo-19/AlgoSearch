
import { useState, useEffect, useRef } from "react";

function SearchBar({ query, setQuery, suggestions }) {
    const [activeIndex, setActiveIndex] = useState(-1);
    const [isOpen, setIsOpen] = useState(false);

    const searchRef = useRef(null);

    // Close suggestions when clicking anywhere outside the search component.
    useEffect(() => {
        function handleOutsideClick(event) {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target)
            ) {
                setIsOpen(false);
                setActiveIndex(-1);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    // Reset keyboard selection when the query changes.
    useEffect(() => {
        setActiveIndex(-1);
    }, [query]);

    function handleSubmit(event) {
        event.preventDefault();

        if (activeIndex >= 0 && suggestions[activeIndex]) {
            window.open(
                suggestions[activeIndex].url,
                "_blank",
                "noopener,noreferrer"
            );

            setIsOpen(false);
        }
    }

    function handleKeyDown(event) {
        if (event.key === "ArrowDown" && suggestions.length > 0) {
            event.preventDefault();
            setIsOpen(true);

            setActiveIndex(current =>
                current < suggestions.length - 1 ? current + 1 : 0
            );
        }

        if (event.key === "ArrowUp" && suggestions.length > 0) {
            event.preventDefault();
            setIsOpen(true);

            setActiveIndex(current =>
                current > 0 ? current - 1 : suggestions.length - 1
            );
        }

        if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();

            const selectedProblem = suggestions[activeIndex];

            if (selectedProblem) {
                window.open(
                    selectedProblem.url,
                    "_blank",
                    "noopener,noreferrer"
                );
                setIsOpen(false);
            }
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
        <form
            className="search-box"
            onSubmit={handleSubmit}
            ref={searchRef}
        >
            <div className="search-input-wrapper">
                <input
                    type="text"
                    value={query}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                        if (query.trim() !== "") {
                            setIsOpen(true);
                        }
                    }}
                    placeholder="Search DP, Graphs, Trees, Two Sum..."
                    autoComplete="off"
                />

                {isOpen &&
                    query.trim() !== "" &&
                    suggestions.length > 0 && (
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
                                    onMouseEnter={() =>
                                        setActiveIndex(index)
                                    }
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
                                        className={`suggestion-difficulty ${
                                            (
                                                problem.difficulty || "unknown"
                                            ).toLowerCase()
                                        }`}
                                    >
                                        {problem.difficulty || "Unknown"}
                                    </span>
                                </a>
                            ))}
                        </div>
                    )}

                {isOpen &&
                    query.trim() !== "" &&
                    suggestions.length === 0 && (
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



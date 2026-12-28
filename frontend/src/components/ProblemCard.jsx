
function ProblemCard({ problem }) {
    return (
        <div className="problem-card">

            <h3>{problem.title}</h3>

            <p className="platform">
                {problem.platform}
            </p>

            <div className="tags">
                {problem.tags.map((tag) => (
                    <span key={tag} className="tag">
                        {tag}
                    </span>
                ))}
            </div>

            <p>
                Difficulty: {problem.difficulty}
            </p>

            {problem.rating !== null && (
                <p>Rating: {problem.rating}</p>
            )}

            <a
                href={problem.url}
                target="_blank"
                rel="noopener noreferrer"
            >
                Solve Problem →
            </a>

        </div>
    );
}

export default ProblemCard;

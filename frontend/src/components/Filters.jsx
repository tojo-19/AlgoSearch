
function Filters({
    difficulty,
    setDifficulty,
    platform,
    setPlatform
}) {

    return (
        <div className="filters">

            <div className="filter-group">
                <label>Difficulty:</label>

                <select
                    value={difficulty}
                    onChange={(event) =>
                        setDifficulty(event.target.value)
                    }
                >
                    <option value="All">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Difficult">Difficult</option>
                    <option value="Unknown">Unknown</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Platform:</label>

                <select
                    value={platform}
                    onChange={(event) =>
                        setPlatform(event.target.value)
                    }
                >
                    <option value="All">All Platforms</option>
                    <option value="Codeforces">Codeforces</option>
                    <option value="LeetCode">LeetCode</option>
                    <option value="CodeChef">CodeChef</option>
                    <option value="AtCoder">AtCoder</option>
                    <option value="CSES">CSES</option>
                    <option value="ICPC">ICPC</option>
                </select>
            </div>

        </div>
    );
}

export default Filters;


function Navbar({ theme, onToggleTheme }) {
    return (
        <nav className="navbar">

            <div className="logo">
                <h2>AlgoSearch</h2>
            </div>

            <div className="nav-links">
                <a href="#problems">Problems</a>
                <a href="#icpc">ICPC Archive</a>
                <a href="#contests">Contests</a>
                <a href="#hackathons">Hackathons</a>
            </div>

            <button
                className="theme-button"
                onClick={onToggleTheme}
            >
                {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>

        </nav>
    );
}

export default Navbar;

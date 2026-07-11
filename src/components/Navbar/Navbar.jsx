import "./navbar.css";
export default function Navbar() {
  return (
    <header className="navbar">
      <h2 className="logo">Mini Profile Card</h2>
      <nav>
        <h3>Home</h3>
      </nav>
      <nav>
        <h3>Profiles</h3>
      </nav>
      <nav>
        <h3>Team</h3>
      </nav>
      <nav>
        <h3>About</h3>
      </nav>
    </header>
  );
}
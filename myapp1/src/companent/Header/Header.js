import "./Header.css";

export default function Header({ cinema }) {
  return (
    <div>
      <header className="navbar">
        <h1 >{cinema.name}</h1>

        <div className="navbar__info">
          <span>{cinema.address}</span>
          <span>⭐ {cinema.rating}</span>
        </div>
      </header>
    </div>
  )
}
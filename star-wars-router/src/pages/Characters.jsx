import { Link } from "react-router-dom";
import { characters } from "../data";

export default function Characters() {
  return (
    <div>
      <h1>Characters</h1>
      <ul>
        {characters.map(c => (
          <li key={c.id}>
            <Link to={`/characters/${c.id}`}>{c.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useParams } from "react-router-dom";
import { characters } from "../data";

export default function CharacterDetails() {
  const { id } = useParams();
  const character = characters.find(c => c.id === Number(id));

  if (!character) {
    return <h2>Character not found</h2>;
  }

  const color = character.side === "Dark" ? "red" : "blue";

  return (
    <div style={{ color }}>
      <h1>{character.name}</h1>
      <p>Role: {character.role}</p>
      <p>Side: {character.side}</p>
    </div>
  );
}

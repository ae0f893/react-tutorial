import { people } from "./data.js";
import { getImageUrl } from "./utils.js";

const chemistItems = people.filter((person) => person.profession === "chemist");

const nonChemistItems = people.filter(
  (person) => person.profession !== "chemist"
);

function ListSection({ title, people }) {
  const content = people.map((person) => (
    <li key={person.id}>
      <img src={getImageUrl(person)} alt={person.name} />
      <p>
        <b>{person.name}:</b>
        {" " + person.profession + " "}
        known for {person.accomplishment}
      </p>
    </li>
  ));

  return (
    <>
      <h2>{title}</h2>
      <ul>{content}</ul>
    </>
  );
}

export default function RenderList() {
  return (
    <article>
      <h1>scientist</h1>
      <ListSection title="Chemist" people={chemistItems}></ListSection>
      <ListSection title="Everyone Else" people={nonChemistItems}></ListSection>
    </article>
  );
}

function RenderListFool() {
  const chemistItems = people
    .filter((person) => person.profession === "chemist")
    .map((person) => (
      <li key={person.id}>
        <img src={getImageUrl(person)} alt={person.name} />
        <p>
          <b>{person.name}:</b>
          {" " + person.profession + " "}
          known for {person.accomplishment}
        </p>
      </li>
    ));
  const nonChemistItems = people
    .filter((person) => person.profession !== "chemist")
    .map((person) => (
      <li key={person.id}>
        <img src={getImageUrl(person)} alt={person.name} />
        <p>
          <b>{person.name}:</b>
          {" " + person.profession + " "}
          known for {person.accomplishment}
        </p>
      </li>
    ));
  return (
    <article>
      <h1>scientist</h1>
      <h2>chemist</h2>
      <ul>{chemistItems}</ul>
      <h2>Everyone Else</h2>
      <ul>{nonChemistItems}</ul>
    </article>
  );
}

const people = [
  "Creola Katherine Johnson: mathematician",
  "Mario José Molina-Pasquel Henríquez: chemist",
  "Mohammad Abdus Salam: physicist",
  "Percy Lavon Julian: chemist",
  "Subrahmanyan Chandrasekhar: astrophysicist",
];

function Component(props) {
  console.log("props:" + JSON.stringify(props));
  console.log("id:" + props.id);
  console.log("name:" + props.name);
}

export default function Verify() {
  const listItems = people.map((person, i) => <li key={i}>{person}</li>);
  return <ul>{listItems}</ul>;
}

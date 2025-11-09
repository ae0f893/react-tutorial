import { LevelContext } from "./LevelContext";

export default function Section({ level, children }) {
  return (
    <section className="section">
      <LevelContext.Provider value={level}>{children}</LevelContext.Provider>
      {/* React v19から、.Providerは不必要になった模様 */}
      {/* <LevelContext value={level}>{children}</LevelContext> */}
    </section>
  );
}

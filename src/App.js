import { useState } from "react";
import MailBox from "./components/MailBox";
import Proposal from "./components/Proposal";
import FallingEffects from "./components/FallingEffects";

function App() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="app">
      <FallingEffects />
      {!opened ? (
        <MailBox onOpen={() => setOpened(true)} />
      ) : (
        <Proposal />
      )}
    </div>
  );
}

export default App;

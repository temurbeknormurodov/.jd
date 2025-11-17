import React from "react";
export { default as Navbar } from "./Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <h2>Контент приложения</h2>
      </main>
    </div>
  );
}

export default App;

import React from "react";
import UserList from "./components/UserList";
import "./App.css"

function App() {
  return (
      <>

        <h1 className="header">Users // Posts</h1>

        <div className="app">
          <UserList />
        </div>

      </>
  );
}

export default App;


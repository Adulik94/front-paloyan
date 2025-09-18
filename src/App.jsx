import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Posts from "./components/Posts/Posts";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
      />
      <Posts search={search} />
    </>
  );
}

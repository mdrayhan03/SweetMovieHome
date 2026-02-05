import { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "./components/Header";
import SearchMovie from "./components/SearchMovie";
import Footer from "./components/Footer";


// import cardImg from './assets/react.svg'
import './App.css';

function App() {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('') ;
  // const [msg, setMsg] = useState('Message') ;

  return (
    <>
      <Header
        isSearch={isSearchActive}
        onSearchClick={() => setIsSearchActive(!isSearchActive)}
      />
      <SearchMovie active={isSearchActive} setActive={setIsSearchActive} setSearchQuery={setSearchQuery} />
      <main>
        <Outlet context={{searchQuery}} />
      </main>
      <Footer />
    </>
  );
}

export default App;

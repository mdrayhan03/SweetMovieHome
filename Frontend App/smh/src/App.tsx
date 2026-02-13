import { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "./components/Header";
import SearchMovie from "./components/SearchMovie";
import MessageShow from "./components/MessageShow";
import Footer from "./components/Footer";


// import cardImg from './assets/react.svg'
import './App.css';

interface Message {
  msg: string;
  type?: "success" | "danger" | "warning" | "info";
}

function App() {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('') ;
  const [message, setMessage] = useState<Message>({ msg: "" });

  return (
    <>
      <Header
        isSearch={isSearchActive}
        onSearchClick={() => setIsSearchActive(!isSearchActive)}
      />
      <SearchMovie active={isSearchActive} setActive={setIsSearchActive} setSearchQuery={setSearchQuery} />
      <MessageShow
          message={message.msg}
          type={message?.type}
          onClose={() => setMessage({ msg: "" })}
        />
      <main>
        <Outlet context={{searchQuery, setMessage}} />
      </main>
      <Footer />
    </>
  );
}

export default App;

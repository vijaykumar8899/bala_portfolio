import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__brand">
          <a href="#home">My Portfolio</a>
        </div>
        <nav className="header__nav">
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#teaching">Teaching</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;

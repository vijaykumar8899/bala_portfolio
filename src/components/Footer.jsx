import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <p>Designed and built with React.</p>
      <p>© {new Date().getFullYear()} My Portfolio</p>
    </footer>
  );
}

export default Footer;

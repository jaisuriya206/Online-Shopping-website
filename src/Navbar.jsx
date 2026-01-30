import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#0e324a",
    color: "white",
    fontWeight: "bold",
    position: "sticky",
    top: 0,
    zIndex: 100,
  };

  const logoStyle = {
    display: "flex",
    alignItems: "center",
    fontSize: "24px",
  };

  const logoImgStyle = {
    width: "50px",
    height: "50px",
    marginRight: "10px",
  };

  const linkStyle = {
    margin: "0 15px",
    textDecoration: "none",
    color: "white",
    fontSize: "16px",
  };

 

  return (
    <nav style={navStyle}>
      {/* Logo */}
      <div style={logoStyle}>
        <img
          src="https://www.veenaworld.com/assets/images/header/veena-world-logo.svg"
          alt="Shop Logo"
          style={logoImgStyle}
        />
        Bykart
      </div>

      {/* Links */}
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        
        <Link to="/products" style={linkStyle}>Products</Link>
        <Link to="/add" style={linkStyle}>Add Product</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;


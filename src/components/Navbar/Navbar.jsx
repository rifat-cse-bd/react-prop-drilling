import React from 'react';
import "./Navbar.css"

const Navbar = () => {
    return (
        <div>
        <div className="nav-container">
            <div className="left">
                <h3 style={{fontWeight:'bold'}}>CS — Ticket System</h3>
            </div>

            <div className="right">
                 <ul>
                    <li>Home</li>
                    <li>FAQ</li>
                    <li>Changelog</li>
                    <li>Blog</li>
                    <li>Download</li>
                    <li>Contact</li>
                    <li><button className="btn btn-primary">+ New Ticket</button></li>
                 </ul>
            </div>
            
        </div>
        </div>
    );
};

export default Navbar;
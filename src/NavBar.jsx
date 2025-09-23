import React from 'react';
import './NavBar.css';

const NavBar = () => {

    return(
        <div className='nav-body'>
            <img className='logo' src='https://sayegorgor.github.io/teacozy/photos/logo.png' />
            <ul className='nav-links'>
                <li>
                    <a href='#'>Mission</a>
                </li>
                <li>
                    <a href='#'>Featured Tea</a>
                </li>
                <li>
                    <a href='#'>Locations</a>
                </li>
            </ul>
        </div>
    );
}

export default NavBar;
import React from 'react';

const Header = () => {
  return (
    <header className='header'>
      <div className='logo'>DaveShowcase</div>
      <nav>
        <a href='#home'>Home</a>
        <a href='#features'>Features</a>
        <a href='#about'>About</a>
        <a href='#contact'>Contact</a>
      </nav>
    </header>
  );
};

export default Header;

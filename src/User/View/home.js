import React, { useState, useEffect } from 'react';
import "../Layout/Layout.css";
import Navbar from './mudole/navbar';
import ProductList from './productList';

function Home() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  const isScreen = windowWidth > 768;
  const content = isScreen ? <Desktop /> : <Mobile />;

  return (
    <body>
      {content}
    </body>
  );
};

const Desktop = () => {
  return (
    <body className='Desktop'>
      <Navbar />
      <ProductList />
    </body>
  );
};
const Mobile = () => {
  return (
    <body className='Mobile'>
       <Navbar />
       <ProductList />
    </body>
  );
};
export default Home;

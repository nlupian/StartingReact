import { useState } from 'react';
import Header from './components/Header/Header.jsx';
import CoreConcepts from './components/CoreConcepts.jsx';
import TabButton from './components/TabButton.jsx';
import { EXAMPLES } from './data.js';

function App() {


  return (
    <>
      <Header />
      <main>
        <CoreConcepts />
        
      </main>
    </>
  );
}

export default App;

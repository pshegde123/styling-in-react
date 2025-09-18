// src/App.jsx

import './App.css';
//import Button1 from './components/example-1-normal-css/Button';
//import Button from './components/example-2-inline-css/Button';
//import Button from './components/example-3-styled-components/Button';
//import Button from './components/example-4-css-modules/Button';
import Button from './components/example-5-sass/Button';

const App = () => {
  return (
    <div className="App">
      {
        // Add all example components:
        <Button buttonText="Example 1" />
        //...
      }
    </div>
  );
};

export default App;

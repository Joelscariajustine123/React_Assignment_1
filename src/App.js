import logo from './logo.svg';
import './App.css';
import Counter from './Components/Counter';
import Counter1 from './Components/Counter1';
import Heading from './Components/Header1';
import Foot from './Components/Footer';

function App() {
  return (
    
    <div className="App">
      <Heading />
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
     
      <div className='main'>
          <div className='counter1'> 
            <Counter/>
            <Counter1/>
          </div>
          <Foot/>
      </div>
    </div>
  );
}

export default App;

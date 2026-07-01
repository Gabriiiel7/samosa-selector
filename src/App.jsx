import './App.css';
import { useState } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const updateCount = () => setCount(count + multiplier);

  return (
    <div className="App">
      <h1>"Samosa Selector"</h1>
      <h2>Count: {count}</h2>
      <img
        className="samosa"
        src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhlepnPOfF1J1UWEMN-DY_2SFjJXHODIoRCC7-zwAJBwHS8LVjp2JI8noQM4i-n5VhL6TTgDC5Ib3_XFqdnRUx0hHioKTpZWwhpyY9xb28TWW0_OwVJrVrO6iS2WjLnDfSciqSpvzefQWQs/s1600/Onion+Samosa+3.jpg" alt="Samosa"
        onClick={updateCount}>
      </img>

      <div className="container">
        <div className="upgrade">
          <h3>Double Stuffed 👯‍♀️</h3>
          <p>Description: 2x per click</p>
          <button>Cost: 10 samosas</button>
        </div>
        <div className="upgrade">
          <h3>Party Pack 🎉</h3>
          <p>Description: 5x per click</p>
          <button>Cost: 100 samosas</button>
        </div>
        <div className="upgrade">
          <h3>Full Feast 👩🏽‍🍳</h3>
          <p>Description: 10x per click</p>
          <button>Cost: 1000 samosas</button>
        </div>


      </div>


    </div>


  )
}



export default App


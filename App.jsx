import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  
  const primerNombre = 'Jorge';
  const primerApellido = 'Aguirre';

  const handleCount = () => {
    setCount(count + 1);
  };

  const handleAction = () => {
    if (count % 2 === 0) {
      console.log(primerNombre);
    } else {
      console.log(primerApellido);
    }
  };

  return (
    <div id="app">
      <h1>Campus Connect</h1>
      <button onClick={handleCount}>Count: {count}</button>
      <button onClick={handleAction}>
        {count % 2 === 0 ? 'Crear' : 'Editar'}
      </button>
    </div>
  );
}

export default App;

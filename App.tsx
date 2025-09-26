import { useState } from "react";

function App() {
  
  const [count, setCount] = useState<number>(0); //<number> en typescript para saber que ese contador va a ser un número

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      
      <h1>¡Hola Mundo con React + Vite!</h1>

     
      <h2>Contador: {count}</h2>
      <button onClick={() => setCount(count + 1)}>INCREMENTAR</button>
      <button onClick={() => setCount(count - 1)}>DECREMENTAR</button>
      <button onClick={() => setCount(0)}>RESETEAR</button>
    </div>
  );
}

export default App;






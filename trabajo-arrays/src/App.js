import logo from './logo.svg';
import './App.css';

function App() {

  const miArray=()=>{
    // array estático de números
    //const numerosArray = [18, 27, 54, 63, 36, 45, 72, 81, 90];

    // simulamos array dinámico de objetos
    const numerosArray = [
      {id: 1, numero: 18},
      {id: 2, numero: 27},
      {id: 3, numero: 54},
      {id: 4, numero: 63},
      {id: 5, numero: 36},
    ];
  
    return (
      //<p>{numerosArray.map((numero,index)=>{
        //con arrays estáticos está bien con index
        //return <span key={index}>{index}: {numero}, </span>
      <p>{numerosArray.map((item)=>{
        return <span key={item.id}>{item.id}: {item.numero}, </span>
      
      })}</p>

    )
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          {miArray()}
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;

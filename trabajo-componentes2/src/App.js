import './App.css';
import Saludo from './components/Saludo';




function App() {

  const usuario={
    nombre: "Pepe",
    //apellido: "Perez",
    edad: 26,
    genero: "masculino"
  }

  return (
    <div>
      <Saludo destinatario="chaval" propiedades={usuario}></Saludo>
    </div>
  );
}



export default App;

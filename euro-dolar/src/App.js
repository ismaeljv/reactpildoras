import logo from './logo.svg';
import './App.css';
import { useRef, useState, useEffect } from 'react';

function App() {

  const [valorCambio, setValorCambio] = useState(null);

  const eurosRef = useRef();

  const resultadoRef = useRef();

/*
  Para llamar a API's
  Para manipular el DOM
  Para almacenamiento local
  Para session storage
  Para crear temporizadores
  Para manejar tokens de autenticación con servicios de autenticación
  Para obtener datos en tiempo real a través de WebSockets
  Para eventos del DOM
*/
  useEffect(() => {
    const llamaApi = async () => {
      try{
        const respuesta = await fetch("https://api.exchangerate.host/latest?base=EUR&symbols=USD");
        const datos = await respuesta.json();
        setValorCambio(datos.conversion_rates.USD);
      }catch(error){
        console.error("Error al acceder a la API", error);
        }
    }

    llamaApi();

  }, [] );

  const convertir = () => {
    const eurosValor = eurosRef.current.value;
    const dolares = eurosValor * valorCambio;
    resultadoRef.current.innerHTML = dolares;
  }

  return (
    <div>
      <h1>Conversor de Euros a Dólares</h1>
      <input type="text" placeholder="Euros" ref={eurosRef} />
      <button onClick={convertir}>Convertir</button>
      <p ref={resultadoRef}></p>
    </div>
  );
}

export default App;

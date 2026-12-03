import './App.css';
import React, {useRef} from 'react';
import video from "./assets/devops.mp4"

function App() {

  // Definir el estado para almacenar el valor de la suma

  /*const [resultado, setResultado] = useState(null);

  const botonPulsadoUS=()=>{
    const result=suma(5,7);
    setResultado(result);
  }

  const elemento = <h1 className="centrar-titulo"> Hola Mundo</h1>
  const elemento2 = suma(5,7)
  const elemento3 = <h2>suma(5,7)</h2>
  const elemento4 = <h2>{suma(5,7)}{/*El código JS debe ir entre llaves*//*}</h2>
  const boton = <div>{Button("Presionar")}</div>
  return <div>
    <div>{boton}</div>
    <div>{elemento}</div>
    <div>{elemento2}</div>
    <div>{elemento3}</div>
    <div>{elemento4}</div>
  </div>
}

function Button(texto){
  return <button onClick={botonPulsadoUS} style={{marginTop: "10px", marginLeft:"10px"}}>{texto}</button>
}

function suma(a,b){
  return a + b;
}

const botonPulsado=()=>{
  alert("suma(5,7) = " + suma(5,7));
}
*/

const videoRef = useRef(null);

const videoPlay = () => {
  videoRef.current.play();
}
const videoPause = () => {
  videoRef.current.pause();
}

return (

  <div>
    <video ref={videoRef} width="800" height="600">
      <source src={video} type="video/mp4" />
    </video>
    <div>
      <button onClick={videoPlay}>Play</button>
      <button onClick={videoPause}>Pause</button>
    </div>
  </div>

);

}


export default App;

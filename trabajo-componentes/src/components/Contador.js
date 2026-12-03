import {useState} from 'react';

/*const MiComponenteBasico = () => {

  return (

    <div>Hola holita</div>
  );
}*/

const Contador = () => {
  const [contador, setContador] = useState(1);//estado inicial del contador

  const incrementar = () => {
    setContador(contador + 1);
  }
  const decrementar = () => {
    setContador(contador - 1);
  }

  return (
    <div>
      <button onClick={decrementar}>Decrementar</button>
      <input type="text" value={contador} size="2" style={{ textAlign: 'center' }} readOnly></input>
      <button onClick={incrementar}>Incrementar</button>
    </div>
  )

};


export default Contador;
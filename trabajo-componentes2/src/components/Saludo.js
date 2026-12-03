import trim from 'lodash/trim';

const Saludo = (props) => {

    const {nombre, apellido, edad, genero} = props.propiedades;
    return (
    <div>
        <h1>Hola {props.destinatario}, de nombre {props.propiedades.nombre} {props.propiedades.apellido},</h1>
        {trim(props.propiedades.nombre) && (<p>edad {props.propiedades.edad} y género {props.propiedades.genero}</p>)}

        {props.propiedades.nombre ? (<p>edad {props.propiedades.edad} y género {props.propiedades.genero}</p>):(<p>Si soy línea única, el nombre está vacío</p>)}
        {props.propiedades.nombre && props.propiedades.apellido ? (<p>edad {props.propiedades.edad} y género {props.propiedades.genero}</p>):(<p>Nombre y apellidos necesarios</p>)}
        {nombre && (<p>apellido {apellido}, edad {edad} y género {genero} con desestructuración de las propiedades</p>)}
    </div>
    )
}


export default Saludo;
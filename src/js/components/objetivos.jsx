import React, { useState } from "react";

const Objetivos = () => {
  const [hacer, setHacer] = useState("")
  const [enviarTarea, setEnviarTarea] = useState([ "4:00 pm - Sumergirme en mi propia miseria.",
  "4:30 pm - Contemplar el abismo.",
  "5:00 pm - Resolver la hambruna mundial (sin decírselo a nadie).",
  "5:30 pm - Danza y ejercicio.",
  "6:00 pm - Cena conmigo... ¡Esa no la cancelaré!",
  "7:00 pm - Luchar con el odio que me tengo.",
  "7:30 pm - Deslizarme hacia la locura."
])

/*
coloque el array con varios que haceres por gusto, pero perfectamente puede estar vacio.
*/


  const handleTarea = e => {

    setHacer(e.target.value)
  }


  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (hacer.trim() !== "") {
        setEnviarTarea([...enviarTarea, hacer.trim()]);
        setHacer('');
      }
    }
  };

  const eliminarTarea = (indice) => {
    const nuevasTareas = enviarTarea.filter((_, i) => i !== indice);
    setEnviarTarea(nuevasTareas);
  };





  return <div className="d-flex justify-content-center">
    <div className="card tarjeta border border-dark">
      <input onChange={handleTarea} value={hacer} type="text" id="lista"
        placeholder="Que necesitamos hacer?" onKeyDown={handleKeyDown} />
      <div>

        <ul className="list-group list-group-flush my-2 bg-dark">
          {enviarTarea.map((el, i) => i % 2 == 0 ? <li className="lipar list-group-item border border-black" key={i}>{el}
            <span className="fa-solid fa-trash fa-shake text-end" onClick={() => eliminarTarea(i)}></span>
          </li> : <li className="liimpar list-group-item border border-black " key={i}>{el}
           <span className="fa-solid fa-trash-can fa-bounce" onClick={() => eliminarTarea(i)}></span>
          </li>)}
        </ul>
        <div className="form-text border border-dark haceres py-2"> {enviarTarea.length > 0 ?
          `Quedan ${enviarTarea.length} tareas por hacer` :
          <>Tas libre juega minecraft <i className="fa-solid fa-gamepad fa-bounce text-danger"></i></>} </div>
      </div>
    </div>

  </div>
}

export default Objetivos
import { useState } from "react";

function FormularioEventos() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
  });

  const [campoActivo, setCampoActivo] = useState("");
  const [mensajeFoco, setMensajeFoco] = useState("");
  const [mensajeTecla, setMensajeTecla] = useState("");
  const [mensajeEnvio, setMensajeEnvio] = useState("");
  const [botonActivo, setBotonActivo] = useState(false);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    setFormulario((datosAnteriores) => ({
      ...datosAnteriores,
      [name]: value,
    }));

    console.log(`Cambio en ${name}:`, value);
  };

  const manejarFoco = (evento) => {
    const { name } = evento.target;

    setCampoActivo(name);
    setMensajeFoco(`El campo ${name} está activo.`);

    console.log(`El campo ${name} recibió el foco.`);
  };

  const manejarDesenfoque = (evento) => {
    const { name } = evento.target;

    setCampoActivo("");
    setMensajeFoco(`El campo ${name} perdió el foco.`);

    console.log(`El campo ${name} perdió el foco.`);
  };

  const manejarTecla = (evento) => {
    if (evento.key === "Enter") {
      evento.preventDefault();

      const mensaje = "Se presionó Enter en el campo nombre.";

      setMensajeTecla(mensaje);
      console.log(mensaje);
    }
  };

  const manejarEntradaMouse = () => {
    setBotonActivo(true);
    console.log("El mouse ingresó al botón.");
  };

  const manejarSalidaMouse = () => {
    setBotonActivo(false);
    console.log("El mouse salió del botón.");
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();

    console.log("Datos enviados:", formulario);

    setMensajeEnvio(
      `Formulario enviado correctamente por ${formulario.nombre}.`
    );

    setFormulario({
      nombre: "",
      correo: "",
    });

    setCampoActivo("");
    setMensajeFoco("");
    setMensajeTecla("");
  };

  return (
    <section className="tarjeta-formulario">
      <h2>Formulario de contacto</h2>

      <p className="instruccion">
        Completa los campos y observa las interacciones que se producen.
      </p>

      <form onSubmit={manejarEnvio} className="formulario">
        <div className="grupo-campo">
          <label htmlFor="nombre">Nombre</label>

          <input
            id="nombre"
            name="nombre"
            type="text"
            value={formulario.nombre}
            placeholder="Ingrese su nombre"
            className={campoActivo === "nombre" ? "campo-activo" : ""}
            onChange={manejarCambio}
            onFocus={manejarFoco}
            onBlur={manejarDesenfoque}
            onKeyDown={manejarTecla}
            required
          />
        </div>

        <div className="grupo-campo">
          <label htmlFor="correo">Correo electrónico</label>

          <input
            id="correo"
            name="correo"
            type="email"
            value={formulario.correo}
            placeholder="nombre@correo.com"
            className={campoActivo === "correo" ? "campo-activo" : ""}
            onChange={manejarCambio}
            onFocus={manejarFoco}
            onBlur={manejarDesenfoque}
            required
          />
        </div>

        <button
          type="submit"
          className={botonActivo ? "boton boton-activo" : "boton"}
          onMouseEnter={manejarEntradaMouse}
          onMouseLeave={manejarSalidaMouse}
        >
          Enviar formulario
        </button>
      </form>

      <section className="panel-eventos" aria-live="polite">
        <h3>Estado de los eventos</h3>

        <p>
          <strong>Nombre:</strong>{" "}
          {formulario.nombre || "Sin datos ingresados"}
        </p>

        <p>
          <strong>Correo:</strong>{" "}
          {formulario.correo || "Sin datos ingresados"}
        </p>

        {mensajeFoco && <p className="mensaje-info">{mensajeFoco}</p>}

        {mensajeTecla && <p className="mensaje-tecla">{mensajeTecla}</p>}

        {mensajeEnvio && <p className="mensaje-exito">{mensajeEnvio}</p>}
      </section>
    </section>
  );
}

export default FormularioEventos;
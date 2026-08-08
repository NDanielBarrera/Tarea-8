import FormularioEventos from "./components/FormularioEventos";
import "./App.css";

function App() {
  return (
    <main className="aplicacion">
      <section className="presentacion">
        <p className="etiqueta">Módulo 2 - Unidad 4</p>

        <h1>Manejo de eventos en React</h1>

        <p className="descripcion">
          Formulario controlado para practicar eventos del navegador y eventos
          de formularios mediante React.
        </p>
      </section>

      <FormularioEventos />
    </main>
  );
}

export default App;
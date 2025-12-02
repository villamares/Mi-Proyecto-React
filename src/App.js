import logo from './logo.svg';
import './App.css';
import MiPrimerEstado from './components/MiPrimerEstado';
import MiPrimerEstadoEjercicio from './components/MiPrimerEstadoEjercicio';
import CajaInteractiva from './components/CajaInteractiva';
import OtroEstado from './components/OtroEstado';
import UnEstadoMas from './components/UnEstadoMas';



function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>El estado en React: Hook-State</h1>
        {/* <MiPrimerEstado/> */}
        {/* <MiPrimerEstadoEjercicio/> */}
        <UnEstadoMas/>
        <OtroEstado/> 
        <CajaInteractiva/>
      </header>
    </div>
  );
}

export default App;

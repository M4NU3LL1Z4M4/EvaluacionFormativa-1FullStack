import logo from './logo.svg';
import './App.css';
import NavbarPrincipal from './components/Navbar';
import BannerPrincipal from './components/Banner';
import InformacionPrincipal from './components/Informacion';
import FooterPrincipal from './components/Footer';

function App() {
  return (
    <div className="">
    <NavbarPrincipal/>
    <div className='container'>
    <BannerPrincipal/>
    <InformacionPrincipal/>
    </div>
    <FooterPrincipal/>
  </div>
  );
}

export default App;

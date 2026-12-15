import { Rooster, UAA, ReportUAA_White } from "../assets/index_assets";
import './Header.css';

function Header(){
    return(
        <header className="topbar">
            <img src={Rooster} alt='Gallo UAA'/>
            <img src={ReportUAA_White} alt='Logo ReportUAA'/>
            <img src={UAA} alt='Logo UAA'/>
        </header>
    );
}

export default Header;
import "./Navbar.css";
import { RiArrowDropDownLine } from "react-icons/ri";
export default function NavBar(){

    return (
        <>
         <header className="navbar-header">
            <nav className="navbar">
             <div className="logo">

                <img src="https://thumbs.dreamstime.com/b/aeroplan-globe-logo-abstract-travel-agency-vector-template-design-creative-flight-logo-aeroplan-globe-logo-abstract-320862980.jpg" alt="main-logo" />

             </div>

             <div className="nav-links">
                <ul>
                    <li>INR <span><img src="https://pub-81ec23ec153442fbbd8df9634813c412.r2.dev/Navbar/images.png" alt="Indian Flag" /></span></li>
                    <li>Shop Travel <span>< RiArrowDropDownLine/></span></li>
                     <li><a href="#">Our Career</a></li>
                    <li><a href="#">Support</a></li>
                    <li>Login / Sign Up</li>
                </ul>
             </div>
                

            </nav>
         </header>
        </>
    )
}
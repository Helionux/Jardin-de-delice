import Logo from '../../assets/Images/logo-img.jpg'
import './Navbar.css'

export default function Navbar() {
  return (
      <header class="header" id="header">
        {/* <!--barre de navigation--> */}
        <nav class="nav contenu">
            <a href="#" class="nav_logo">
                <img src={Logo} alt="image" />
                <span>le jardin des délices</span>
            </a>
            <div class="nav_menu" id="nav-menu">
                <ul class="nav_list">
                    <li><a href="#home" class="nav_link active">accuiel</a></li>
                    <li><a href="#about" class="nav_link">à propos</a></li>
                    <li><a href="#menu" class="nav_link">menu</a></li>
                    <li><a href="#event" class="nav_link">évènement</a></li>
                    <li><a href="#contact" class="nav_link">contact</a></li>
                    <li><a href="#" class="nav_link btn">résever</a></li>
                </ul>
                {/* <!--bouton de fermeture--> */}
                <div class="nav_close" id="nav-close">
                    <i class="ri-close-large-line"></i>
                </div>
            </div>
            {/* <!--ouverture du menu--> */}
            <div class="nav_toggle" id="nav-toggle">
                <i class="ri-menu-fill"></i>
            </div>
        </nav>
    </header>
  )
}

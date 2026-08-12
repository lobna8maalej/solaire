import { Link } from "react-router-dom";
import "./Hero.css";


export default function Hero() {

return (

<section className="hero">


<h1>
Solutions solaires intelligentes
</h1>


<p>
Installation de panneaux photovoltaïques pour maisons,
entreprises et industries.
</p>



<div className="hero-buttons">


<Link 
to="/quote"
className="hero-btn"
>
Demander un devis
</Link>



<Link 
to="/appointment"
className="hero-btn"
>
Prendre rendez-vous
</Link>


</div>


</section>

);

}
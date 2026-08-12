import Auth from "../Auth/Auth.jsx";
import "./Home.css";
import Testimonials from "../../components/Testimonials/Testimonials.jsx";


export default function Home(){

return (

<div className="home">


<Auth />


<h2>
⭐ Avis de nos clients
</h2>


<Testimonials />


<footer>

<h2>
☀️ Solar Energy
</h2>

<p>
Solutions solaires modernes en Tunisie
</p>

</footer>


</div>

);

}
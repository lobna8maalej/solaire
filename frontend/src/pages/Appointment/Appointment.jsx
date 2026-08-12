import { useEffect, useState } from "react";
import axios from "axios";
import "./Appointment.css";


export default function Appointment(){


const [appointments,setAppointments] = useState([]);



useEffect(()=>{


axios
.get("http://localhost:3000/api/appointments")
.then((res)=>{


console.log("API RESPONSE :",res.data);


// Cas 1 : API retourne directement un tableau
if(Array.isArray(res.data)){

setAppointments(res.data);

}


// Cas 2 : API retourne {appointments:[...]}
else if(Array.isArray(res.data.appointments)){

setAppointments(res.data.appointments);

}


// Cas 3 : sécurité
else{

setAppointments([]);

}


})


.catch((error)=>{

console.log(error);

});


},[]);



return (

<div className="appointment-page">


<h1>
Liste des rendez-vous
</h1>


{

appointments.length === 0 ? (

<p>
Aucun rendez-vous trouvé
</p>

)

:

(

appointments.map((item)=>(


<div 
className="appointment-card"
key={item._id}
>


<h2>
{item.customerName}
</h2>


<p>
📧 {item.email}
</p>


<p>
📞 {item.phone}
</p>


<p>
📅 
{
new Date(item.appointmentDate)
.toLocaleDateString()
}
</p>


<p>
📍 {item.address}
</p>


<p>
💬 {item.message}
</p>


<p>
Statut : {item.status}
</p>


</div>


))

)


}



</div>

);


}
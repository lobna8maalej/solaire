import { useEffect, useState } from "react";
import axios from "axios";
import "./Testimonials.css";


export default function Testimonials(){

const [reviews,setReviews] = useState([]);



useEffect(()=>{


axios
.get("http://localhost:3000/api/reviews")

.then((res)=>{


console.log("API REVIEWS :", res.data);


// si backend retourne {data:[...]}

if(res.data.data){

setReviews(
res.data.data.filter(
review => review.status === "Approved"
)
);

}


// si backend retourne directement [...]

else{

setReviews(
res.data.filter(
review => review.status === "Approved"
)
);

}


})


.catch((error)=>{

console.log("Erreur API :",error);

});


},[]);


return (

<div className="testimonials-container">

{
reviews
.filter(review => review.status==="Approved")
.map(review=>(

<div className="review-card" key={review._id}>

<h3>
{review.customerName}
</h3>


<p>
{"⭐".repeat(review.rating)}
</p>


<p>
{review.comment}
</p>


<strong>
{review.productName}
</strong>


</div>

))
}

</div>

);

}

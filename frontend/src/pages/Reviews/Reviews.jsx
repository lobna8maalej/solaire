import "./Reviews.css";

export default function Reviews(){

  const reviews = [
    {
      name:"Ahmed Ben Ali",
      rating:5,
      comment:"Très bonne installation solaire."
    },
    {
      name:"Sami Trabelsi",
      rating:4,
      comment:"Service professionnel."
    }
  ];


  return (
    <div className="reviews-page">

      <h1>
        Avis clients
      </h1>


      {
        reviews.map((review,index)=>(

          <div key={index}>

            <h3>
              {review.name}
            </h3>

            <p>
              ⭐ {review.rating}/5
            </p>

            <p>
              {review.comment}
            </p>

          </div>

        ))
      }


    </div>
  );
}
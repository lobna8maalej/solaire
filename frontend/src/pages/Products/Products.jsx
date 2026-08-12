import { useEffect, useState } from "react";
import axios from "axios";
import "./Products.css";
import { useNavigate } from "react-router-dom";

export default function Products() {

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const navigate = useNavigate();



  const handleLogout = () => {

    localStorage.removeItem("token");

    alert("Déconnexion réussie");

    navigate("/auth");

  };



  useEffect(() => {


    const getProducts = async () => {


      try {


        const [
          panels,
          batteries,
          inverters

        ] = await Promise.all([


          axios.get("http://localhost:3000/api/panels"),


          axios.get("http://localhost:3000/api/batteries"),


          axios.get("http://localhost:3000/api/inverters")


        ]);



        const data = [


          ...panels.data.map(item => ({

            ...item,

            category:"Panneau solaire"

          })),



          ...batteries.data.map(item => ({

            ...item,

            category:"Batterie solaire"

          })),



          ...inverters.data.map(item => ({

            ...item,

            category:"Onduleur solaire"

          }))


        ];



        setProducts(data);



      } catch(error){

        console.log(error);

      }


    };



    getProducts();


  }, []);




  // FILTRE PRODUITS

  const filteredProducts = products.filter((product) => {


const value = search.toLowerCase();


return (

product.name?.toLowerCase().includes(value)

||

product.brand?.toLowerCase().includes(value)

||

product.category?.toLowerCase().includes(value)

||

product.technology?.toLowerCase().includes(value)

||

product.type?.toLowerCase().includes(value)

);


});




  return (

    <div className="products-page">



      <div className="products-header">


        <h1>
          ☀️ Nos Produits Solaires
        </h1>



        <button

          className="logout-btn"

          onClick={handleLogout}

        >

          Déconnexion

        </button>


      </div>





      {/* ===== FILTRE ===== */}


     <div className="search-container">


<input

type="text"

placeholder="🔍 Rechercher un panneau, une batterie ou un onduleur..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


</div>




      <div className="products-list">


        {


          filteredProducts.map((product)=>(


            <div

              className="product-card"

              key={product._id}

            >



              <img

                src={product.image}

                alt={product.name}

                className="product-image"

              />




              <h3>

                {product.name}

              </h3>




              <p>

                <strong>Catégorie :</strong> {product.category}

              </p>




              <p>

                <strong>Marque :</strong> {product.brand}

              </p>




              {
                product.power &&

                <p>

                  <strong>Puissance :</strong> {product.power} W

                </p>

              }




              {
                product.capacity &&

                <p>

                  <strong>Capacité :</strong> {product.capacity} Ah

                </p>

              }




              {
                product.voltage &&

                <p>

                  <strong>Tension :</strong> {product.voltage} V

                </p>

              }




              {
                product.technology &&

                <p>

                  <strong>Technologie :</strong> {product.technology}

                </p>

              }




              {
                product.type &&

                <p>

                  <strong>Type :</strong> {product.type}

                </p>

              }




              {
                product.efficiency &&

                <p>

                  <strong>Rendement :</strong> {product.efficiency} %

                </p>

              }




              <p>

                {product.description}

              </p>





              <h3 className="price">

                {product.price} DT

              </h3>

<div className="product-actions">


  <p className={
    product.inStock
    ? "stock available"
    : "stock unavailable"
  }>

    {
      product.inStock
      ?
      "✅ En stock"
      :
      "❌ Rupture"
    }

  </p>



  <button

    disabled={!product.inStock}

    onClick={() =>
      navigate("/quote", {
        state:{
          product:product
        }
      })
    }

  >

    Demander un devis

  </button>


</div>
</div>

            

          ))

        }



      </div>



    </div>

  );

}
import { useEffect, useState } from "react";
import axios from "axios";
import "./Products.css";


export default function Products() {


  const [products, setProducts] = useState([]);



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
            category: "Panneau solaire"
          })),


          ...batteries.data.map(item => ({
            ...item,
            category: "Batterie solaire"
          })),


          ...inverters.data.map(item => ({
            ...item,
            category: "Onduleur solaire"
          }))


        ];



        setProducts(data);



      } catch(error){

        console.log(error);

      }


    };



    getProducts();


  }, []);




  const renderProducts = (category) => {


    return products
      .filter(product => product.category === category)
      .map(product => (


        <div 
          className="product-card"
          key={product._id}
        >


          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />



          <h2>
            {product.name}
          </h2>



          <p>
            <strong>Marque :</strong> {product.brand}
          </p>



          {product.power &&

            <p>
              <strong>Puissance :</strong> {product.power} W
            </p>

          }



          {product.capacity &&

            <p>
              <strong>Capacité :</strong> {product.capacity}Ah
            </p>

          }



          {product.voltage &&

            <p>
              <strong>Tension :</strong> {product.voltage} V
            </p>

          }



          {product.technology &&

            <p>
              <strong>Technologie :</strong> {product.technology}
            </p>

          }



          {product.type &&

            <p>
              <strong>Type :</strong> {product.type}
            </p>

          }



          {product.efficiency &&

            <p>
              <strong>Rendement :</strong> {product.efficiency} %
            </p>

          }



          <p className="description">
            {product.description}
          </p>



          <h3 className="price">
            {product.price} DT
          </h3>




          <p className={
            product.inStock
            ? "stock available"
            : "stock unavailable"
          }>

            {
              product.inStock
              ? "✅ Disponible"
              : "❌ Rupture de stock"
            }

          </p>



          <button disabled={!product.inStock}>
            Commander
          </button>



        </div>


      ));


  };




  return (


    <div className="products-page">


      <h1>
        Nos Produits
      </h1>



      <section>


        <h2>
          ☀️ Panneaux solaires
        </h2>


        <div className="products-list">

          {renderProducts("Panneau solaire")}

        </div>


      </section>





      <section>


        <h2>
          🔋 Batteries solaires
        </h2>


        <div className="products-list">

          {renderProducts("Batterie solaire")}

        </div>


      </section>





      <section>


        <h2>
          ⚡ Onduleurs solaires
        </h2>


        <div className="products-list">

          {renderProducts("Onduleur solaire")}

        </div>


      </section>





      <footer>


        <h2>
          ☀️ Solar Energy
        </h2>


        <p>
          Solutions solaires modernes en Tunisie
        </p>


        <p>
          © 2026 Solar Energy
        </p>


      </footer>



    </div>


  );


}
import { Package } from "lucide-react";


type Props = {
  products: any[];
};


export default function LowStock({ products }: Props) {


  return (

    <div className="
    border
    border-gold/10
    p-6
    ">


      <div className="flex items-center gap-3 mb-5">

        <Package className="text-gold w-5 h-5"/>

        <h2 className="
        text-[#F5E6C8]
        text-xl
        font-serif
        ">
          Low Stock Products
        </h2>

      </div>





      {
        products.length === 0 ?


        <p className="text-gray-400 text-sm">
          All products have enough stock
        </p>



        :



        products.map(product=>(


          <div

          key={product.id}

          className="
          flex
          justify-between
          border-b
          border-gold/10
          py-3
          "

          >


            <div>

              <p className="text-[#F5E6C8]">

                {product.name}

              </p>


              <p className="text-xs text-gray-400">

                Stock: {product.stock}

              </p>


            </div>



            <span className="
            text-red-400
            text-sm
            ">

              Low Stock

            </span>



          </div>


        ))


      }



    </div>

  );

}
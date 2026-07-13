import {
  Package,
  ShoppingCart,
  MessageSquare,
  Briefcase,
  Sparkles,
  FileText,
  IndianRupee,
} from "lucide-react";


type Props = {
  products: number;
  orders: number;
  inquiries: number;
  applications: number;
  customRequests: number;
  submissions: number;
  revenue: number;
};


export default function AnalyticsCards({
  products,
  orders,
  inquiries,
  applications,
  customRequests,
  submissions,
  revenue,
}: Props) {


  const cards = [
    {
      title: "Revenue",
      value: `₹${revenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
    },
    {
      title: "Products",
      value: products,
      icon: Package,
    },
    {
      title: "Orders",
      value: orders,
      icon: ShoppingCart,
    },
    {
      title: "Inquiries",
      value: inquiries,
      icon: MessageSquare,
    },
    {
      title: "Applications",
      value: applications,
      icon: Briefcase,
    },
    {
      title: "Custom Requests",
      value: customRequests,
      icon: Sparkles,
    },
    {
      title: "Submissions",
      value: submissions,
      icon: FileText,
    },
  ];



  return (

    <div
      className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-4
      gap-5
      mb-8
      "
    >


      {
        cards.map((card)=>(


          <div

          key={card.title}

          className="
          border
          border-gold/20
          bg-[#15110c]
          p-6
          rounded-xl
          hover:border-gold/60
          transition
          "

          >


            <div
            className="
            flex
            justify-between
            items-center
            "
            >


              <div>


                <p
                className="
                text-[#D4C9A8]/50
                text-xs
                tracking-wider
                uppercase
                "
                >

                  {card.title}

                </p>



                <h2
                className="
                text-3xl
                text-[#F5E6C8]
                mt-3
                font-serif
                "
                >

                  {card.value}

                </h2>


              </div>



              <card.icon

              className="
              w-9
              h-9
              text-gold
              "

              />


            </div>


          </div>


        ))

      }


    </div>

  );

}
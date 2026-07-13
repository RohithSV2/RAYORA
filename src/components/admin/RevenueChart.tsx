import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";


type Props = {
  data: {
    month: string;
    revenue: number;
  }[];
};


export default function RevenueChart({
  data
}: Props) {


  return (

    <div
      className="
      border
      border-gold/20
      bg-[#15110c]
      rounded-xl
      p-6
      mb-8
      "
    >


      <h2
      className="
      text-[#F5E6C8]
      font-serif
      text-xl
      mb-6
      "
      >

        Revenue Overview

      </h2>



      <div
      className="
      h-[300px]
      "
      >


        <ResponsiveContainer
        width="100%"
        height="100%"
        >


          <LineChart data={data}>


            <CartesianGrid
            strokeDasharray="3 3"
            />


            <XAxis
            dataKey="month"
            stroke="#D4C9A8"
            />


            <YAxis
            stroke="#D4C9A8"
            />


            <Tooltip />


            <Line

            type="monotone"

            dataKey="revenue"

            stroke="#D4AF37"

            strokeWidth={3}

            dot={{r:5}}

            />


          </LineChart>


        </ResponsiveContainer>


      </div>


    </div>

  );

}
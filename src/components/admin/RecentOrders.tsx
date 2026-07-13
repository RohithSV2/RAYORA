import { formatINR } from "../../lib/supabase";


type Props = {
  orders:any[];
};



export default function RecentOrders({
  orders
}:Props){


return (

<div
className="
border
border-gold/10
p-6
mb-8
"
>


<h2
className="
text-[#F5E6C8]
text-xl
mb-5
font-serif
"
>

Recent Orders

</h2>



{
orders.length === 0 ?


<p className="text-gray-400">

No orders yet

</p>



:


<div className="space-y-3">


{

orders.map(order=>(


<div

key={order.id}

className="
flex
items-center
justify-between
border-b
border-gold/10
pb-3
"

>



<div>


<p
className="
text-[#F5E6C8]
"
>

{order.customer_name || "Customer"}

</p>



<p
className="
text-xs
text-[#D4C9A8]/40
"
>

{order.product_name || "Product"}

</p>



<p
className="
text-xs
text-gray-500
"
>

{new Date(order.created_at).toLocaleDateString()}

</p>


</div>





<div className="text-right">


<p
className="
text-gold
"
>

{formatINR(order.amount || 0)}

</p>



<span
className="
text-xs
text-[#D4C9A8]/50
"
>

{order.status}

</span>


</div>



</div>


))


}



</div>


}



</div>


);


}
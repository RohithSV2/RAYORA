import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Package,
  ShoppingCart,
  FileText
} from "lucide-react";

import { supabase } from "../../lib/supabase";



type NotificationItem = {

  type:
    | "order"
    | "submission"
    | "stock";

  title:string;

  message:string;

  icon:any;

};





export default function Notifications(){



const [notifications,setNotifications] = useState<NotificationItem[]>([]);

const [open,setOpen] = useState(false);

const [loading,setLoading] = useState(false);


const notificationRef = useRef<HTMLDivElement>(null);







useEffect(()=>{


loadNotifications();



const interval = setInterval(()=>{


loadNotifications();


},30000);



return ()=>clearInterval(interval);



},[]);









useEffect(()=>{


function handleClickOutside(event:MouseEvent){


if(

notificationRef.current &&

!notificationRef.current.contains(
event.target as Node
)

){


setOpen(false);


}


}



document.addEventListener(
"mousedown",
handleClickOutside
);



return ()=>{


document.removeEventListener(
"mousedown",
handleClickOutside
);


};



},[]);









async function loadNotifications(){


try{


setLoading(true);



const [


orders,


submissions,


products



]=await Promise.all([



supabase

.from("orders")

.select("*")

.eq(
"status",
"pending"
)

.order(
"created_at",
{
ascending:false
}
),





supabase

.from("submissions")

.select("*")

.eq(
"status",
"pending"
)

.order(
"created_at",
{
ascending:false
}
),






supabase

.from("products")

.select("*")

.lte(
"stock",
5
)



]);







const data:NotificationItem[]=[





...(orders.data || []).map(item=>({

type:"order" as const,

title:"New Order Received",

message:
item.customer_name ||
"New customer order",

icon:ShoppingCart


})),






...(submissions.data || []).map(item=>({

type:"submission" as const,

title:"New Jewellery Request",

message:
item.name ||
"New submission",

icon:FileText


})),








...(products.data || []).map(item=>({

type:"stock" as const,

title:"Low Stock Alert",

message:
`${item.name || "Product"} has only ${item.stock} left`,

icon:Package


}))





];





setNotifications(data);



}

catch(error){


console.error(
"Notification error:",
error
);


setNotifications([]);


}

finally{


setLoading(false);


}



}










return (



<div

ref={notificationRef}

className="
relative
"

>







<button


onClick={()=>setOpen(!open)}


className="
relative
text-[#F5E6C8]
hover:text-gold
transition
"

>


<Bell

className="
w-6
h-6
"

/>







{

notifications.length>0 &&



<span

className="
absolute
-top-2
-right-2
bg-red-500
text-white
text-xs
w-5
h-5
rounded-full
flex
items-center
justify-center
"

>

{

notifications.length > 9

?

"9+"

:

notifications.length

}


</span>



}





</button>













{

open &&





<div

className="
absolute
right-0
mt-4
w-96
max-w-[90vw]
bg-[#0A0806]
border
border-gold/20
shadow-2xl
z-[100]
rounded-sm
overflow-hidden
"

>






<div

className="
flex
items-center
justify-between
p-5
border-b
border-gold/10
"

>



<h3

className="
text-[#F5E6C8]
font-serif
text-lg
"

>

Notifications

</h3>



<span

className="
text-xs
text-gold
"

>

{

notifications.length

}

</span>



</div>









<div

className="
max-h-[420px]
overflow-y-auto
"

>







{

loading ?





<p

className="
p-6
text-center
text-gray-400
text-sm
"

>

Loading notifications...

</p>





:

notifications.length===0 ?





<p

className="
p-6
text-center
text-gray-400
text-sm
"

>

No new notifications

</p>







:







notifications.map(
(item,index)=>{


const Icon=item.icon;



return(



<div

key={index}

className="
flex
gap-4
p-5
border-b
border-gold/10
hover:bg-gold/5
transition
"

>





<Icon

className="
w-5
h-5
text-gold
mt-1
"

/>






<div>


<p

className="
text-[#F5E6C8]
text-sm
"

>

{item.title}

</p>





<p

className="
text-gray-400
text-xs
mt-1
"

>

{item.message}

</p>




</div>






</div>



)


})



}







</div>







</div>




}







</div>



);



}
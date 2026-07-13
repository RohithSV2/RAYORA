import {
  Plus,
  Package,
  ShoppingCart,
  MessageSquare,
  Briefcase,
  Sparkles,
  FileText,
  ArrowRight
} from "lucide-react";



type Page =
  | "dashboard"
  | "inventory"
  | "orders"
  | "inquiries"
  | "applications"
  | "custom"
  | "submissions";





export default function QuickActions({

onNavigate

}:{

onNavigate:(page:Page)=>void

}) {



const actions = [


{
title:"Add New Product",
description:"Create jewellery product",
icon:Plus,
page:"inventory" as Page
},



{
title:"Manage Inventory",
description:"Update stock and products",
icon:Package,
page:"inventory" as Page
},



{
title:"Manage Orders",
description:"View customer orders",
icon:ShoppingCart,
page:"orders" as Page
},



{
title:"Check Inquiries",
description:"Customer messages",
icon:MessageSquare,
page:"inquiries" as Page
},



{
title:"Applications",
description:"Review job applications",
icon:Briefcase,
page:"applications" as Page
},



{
title:"Custom Requests",
description:"Manage jewellery designs",
icon:Sparkles,
page:"custom" as Page
},



{
title:"Customer Submissions",
description:"View submitted requests",
icon:FileText,
page:"submissions" as Page
}



];








return (


<div

className="
border
border-gold/10
p-6
"

>



<h2

className="
font-serif
text-xl
text-[#F5E6C8]
mb-5
"

>

Quick Actions

</h2>







<div

className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-4
"

>





{

actions.map((action)=>{


const Icon = action.icon;



return(



<button


key={action.title}



onClick={()=>onNavigate(action.page)}



className="
group
border
border-gold/10
p-5
text-left
hover:border-gold/50
transition
"


>






<div

className="
flex
items-center
justify-between
mb-4
"

>



<Icon

className="
w-6
h-6
text-gold
"

/>





<ArrowRight

className="
w-4
h-4
text-gold
opacity-0
group-hover:opacity-100
transition
"

/>



</div>








<p

className="
text-[#F5E6C8]
text-sm
font-medium
"

>

{action.title}

</p>






<p

className="
text-xs
text-[#D4C9A8]/40
mt-2
"

>

{action.description}

</p>






</button>



)


})

}



</div>







</div>


);


}
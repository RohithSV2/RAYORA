import { useState } from "react";

import Notifications from "../../components/admin/Notifications";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  MessageSquare,
  Briefcase,
  Sparkles,
  FileText,
  LogOut,
  Menu,
  X,
  Diamond,
} from "lucide-react";


import { supabase } from "../../lib/supabase";


import AdminDashboard from "./AdminDashboard";
import AdminInventory from "./AdminInventory";
import AdminOrders from "./AdminOrders";
import AdminInquiries from "./AdminInquiries";
import AdminApplications from "./AdminApplications";
import AdminCustom from "./AdminCustom";
import AdminSubmissions from "./AdminSubmissions";





type Page =
  | "dashboard"
  | "inventory"
  | "orders"
  | "inquiries"
  | "applications"
  | "custom"
  | "submissions";






export default function AdminLayout({

onLogout

}:{

onLogout:()=>void

}) {



const [page,setPage] = useState<Page>("dashboard");

const [sidebarOpen,setSidebarOpen] = useState(false);







const handleLogout = async()=>{


await supabase.auth.signOut();


onLogout();


};









const navItems = [


{
id:"dashboard" as Page,
label:"Dashboard",
icon:LayoutDashboard
},


{
id:"inventory" as Page,
label:"Inventory",
icon:Package
},


{
id:"orders" as Page,
label:"Orders",
icon:ShoppingCart
},


{
id:"inquiries" as Page,
label:"Inquiries",
icon:MessageSquare
},


{
id:"applications" as Page,
label:"Applications",
icon:Briefcase
},


{
id:"custom" as Page,
label:"Custom Requests",
icon:Sparkles
},


{
id:"submissions" as Page,
label:"Submissions",
icon:FileText
}


];










return (


<div className="
min-h-screen
bg-[#0E0C09]
flex
">







{/* SIDEBAR */}



<aside


className={`

fixed

top-0

left-0

h-screen

w-64

bg-[#0A0806]

border-r

border-gold/10

z-50

transition-transform

duration-300


lg:sticky


${

sidebarOpen

?

"translate-x-0"

:

"-translate-x-full lg:translate-x-0"

}


`}


>








<div

className="
p-6
border-b
border-gold/10
flex
items-center
justify-between
"

>



<div

className="
flex
items-center
gap-2
"

>


<Diamond

className="
w-5
h-5
text-gold
"

/>



<span

className="
font-serif
text-lg
text-[#F5E6C8]
tracking-[0.2em]
"

>

RAYORA

</span>



</div>





<button


onClick={()=>setSidebarOpen(false)}


className="
lg:hidden
text-[#D4C9A8]/50
"

>


<X/>


</button>




</div>









<nav className="
p-4
space-y-1
">


{


navItems.map(item=>{


const Icon=item.icon;


return(


<button


key={item.id}


onClick={()=>{


setPage(item.id);

setSidebarOpen(false);


}}



className={`


w-full

flex

items-center

gap-3

px-4

py-3

text-sm

transition


${

page===item.id


?


"bg-gold/10 text-gold border-l-2 border-gold"


:


"text-[#D4C9A8]/50 hover:text-[#F5E6C8] border-l-2 border-transparent"


}



`}


>


<Icon className="
w-5
h-5
"/>


{item.label}


</button>


)


})


}



</nav>









<div

className="
absolute
bottom-0
left-0
right-0
p-4
border-t
border-gold/10
"

>


<button


onClick={handleLogout}


className="
w-full
flex
items-center
gap-3
px-4
py-3
text-sm
text-[#D4C9A8]/50
hover:text-red-400
"


>


<LogOut className="
w-5
h-5
"/>


Sign Out


</button>



</div>





</aside>













{


sidebarOpen &&



<div


className="
fixed
inset-0
bg-black/60
z-40
lg:hidden
"

onClick={()=>setSidebarOpen(false)}


/>



}













{/* MAIN */}



<div className="
flex-1
min-w-0
">







<header


className="
sticky
top-0
z-40
bg-[#0A0806]
border-b
border-gold/10
px-6
py-4
flex
items-center
justify-between
"

>




<button


onClick={()=>setSidebarOpen(true)}


className="
lg:hidden
text-[#F5E6C8]
"

>


<Menu/>

</button>







<div

className="
flex
items-center
gap-5
ml-auto
"

>



<span

className="
font-serif
text-lg
text-[#F5E6C8]
tracking-[0.2em]
"

>

RAYORA

</span>




<Notifications />



</div>





</header>









<main

className="
p-6
lg:p-8
"

>







{

page==="dashboard" &&

<AdminDashboard

onNavigate={setPage}

/>


}








{

page==="inventory" &&

<AdminInventory/>


}







{

page==="orders" &&

<AdminOrders/>


}







{

page==="inquiries" &&

<AdminInquiries/>


}







{

page==="applications" &&

<AdminApplications/>


}







{

page==="custom" &&

<AdminCustom/>


}







{

page==="submissions" &&

<AdminSubmissions/>


}









</main>







</div>






</div>



);



}
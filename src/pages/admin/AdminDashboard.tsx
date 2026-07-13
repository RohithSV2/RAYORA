import { useEffect, useState } from "react";


import AnalyticsCards from "../../components/admin/AnalyticsCards";
import RevenueChart from "../../components/admin/RevenueChart";
import RecentOrders from "../../components/admin/RecentOrders";
import PendingSubmissions from "../../components/admin/PendingSubmissions";
import LowStock from "../../components/admin/LowStock";
import QuickActions from "../../components/admin/QuickActions";


import { supabase } from "../../lib/supabase";





type Page =
  | "dashboard"
  | "inventory"
  | "orders"
  | "inquiries"
  | "applications"
  | "custom"
  | "submissions";







export default function AdminDashboard({

onNavigate

}:{

onNavigate:(page:Page)=>void

}) {





const [stats,setStats] = useState({


products:0,

orders:0,

inquiries:0,

applications:0,

customRequests:0,

submissions:0,

revenue:0


});





const [recentOrders,setRecentOrders] = useState<any[]>([]);


const [recentSubmissions,setRecentSubmissions] = useState<any[]>([]);


const [revenueData,setRevenueData] = useState<any[]>([]);


const [lowStockProducts,setLowStockProducts] = useState<any[]>([]);


const [loading,setLoading] = useState(true);









useEffect(()=>{


async function loadDashboard(){



try{





const [


products,


orders,


inquiries,


applications,


customRequests,


submissions



] = await Promise.all([





supabase

.from("products")

.select("*"),






supabase

.from("orders")

.select("*")

.order(

"created_at",

{

ascending:false

}

),







supabase

.from("inquiries")

.select("*",

{

count:"exact",

head:true

}

),







supabase

.from("applications")

.select("*",

{

count:"exact",

head:true

}

),







supabase

.from("custom_requests")

.select("*",

{

count:"exact",

head:true

}

),







supabase

.from("submissions")

.select("*")

.order(

"created_at",

{

ascending:false

}

)






]);









const revenue =


(orders.data || [])

.reduce(

(sum,item)=>


sum + Number(item.amount || 0),


0


);










setStats({



products:

products.data?.length || 0,



orders:

orders.data?.length || 0,



inquiries:

inquiries.count || 0,



applications:

applications.count || 0,



customRequests:

customRequests.count || 0,



submissions:

submissions.data?.length || 0,



revenue



});









setRecentOrders(


(orders.data || [])

.slice(0,5)


);









setRecentSubmissions(


(submissions.data || [])

.slice(0,5)


);









// Revenue Chart Data


const monthly:any = {};





(orders.data || [])

.forEach(order=>{


const month =

new Date(order.created_at)

.toLocaleString(

"default",

{

month:"short"

}

);





monthly[month] =

(monthly[month] || 0)

+

Number(order.amount || 0);





});







setRevenueData(



Object.keys(monthly)

.map(month=>({


month,


revenue:monthly[month]


}))



);









// Low Stock


const lowStock =


(products.data || [])

.filter(item=>

Number(item.stock) <= 5

);




setLowStockProducts(lowStock);








}

catch(error){


console.error(

"Dashboard Error:",

error

);


}

finally{


setLoading(false);


}





}






loadDashboard();





},[]);









return (


<div>







<h1

className="
font-serif
text-3xl
text-[#F5E6C8]
mb-2
"

>

Dashboard

</h1>







<p

className="
text-[#D4C9A8]/40
mb-8
"

>

Welcome back to RAYORA Admin

</p>









{/* Analytics */}


<AnalyticsCards


products={stats.products}


orders={stats.orders}


inquiries={stats.inquiries}


applications={stats.applications}


customRequests={stats.customRequests}


submissions={stats.submissions}


revenue={stats.revenue}


/>









{/* Quick Actions */}


<div className="mt-8">


<QuickActions


onNavigate={onNavigate}


/>


</div>









{/* Revenue Chart */}


<div className="mt-8">


<RevenueChart


data={revenueData}


/>


</div>









{/* Recent Orders */}


<div className="mt-8">


<RecentOrders


orders={recentOrders}


/>


</div>









{/* Pending Submissions */}


<div className="mt-8">


<PendingSubmissions/>


</div>









{/* Low Stock */}


<div className="mt-8">


<LowStock


products={lowStockProducts}


/>


</div>









{/* Customer Submissions */}



<div


className="
border
border-gold/10
p-6
mt-8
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

Recent Customer Submissions

</h2>








{

loading ?



<p className="text-gray-400">

Loading...

</p>






:





recentSubmissions.length===0 ?



<p className="text-gray-400">

No submissions found

</p>







:







recentSubmissions.map(item=>(





<div


key={item.id}


className="
flex
justify-between
border-b
border-gold/10
py-4
"

>






<div>



<p

className="
text-[#F5E6C8]
"

>

{item.name}

</p>







<p

className="
text-xs
text-gray-400
"

>

{item.email}

</p>








<p

className="
text-xs
text-gray-400
mt-1
"

>

{item.jewellery_type}

</p>





</div>








<span

className="
text-yellow-400
text-sm
"

>

{item.status || "pending"}

</span>








</div>






))






}








</div>










</div>



);


}
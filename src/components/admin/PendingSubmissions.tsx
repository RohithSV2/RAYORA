import { useEffect, useState } from "react";
import { Check, X, Trash2 } from "lucide-react";
import { supabase } from "../../lib/supabase";


export default function PendingSubmissions(){

  const [submissions,setSubmissions] = useState<any[]>([]);
  const [loading,setLoading] = useState(true);



  const loadSubmissions = async()=>{

    const {data,error}=await supabase
    .from("submissions")
    .select("*")
    .eq("status","pending")
    .order("created_at",{ascending:false});


    if(!error){

      setSubmissions(data || []);

    }


    setLoading(false);

  };




  useEffect(()=>{

    loadSubmissions();

  },[]);





  const updateStatus = async(
    id:string,
    status:string
  )=>{


    await supabase
    .from("submissions")
    .update({
      status
    })
    .eq("id",id);



    loadSubmissions();

  };





  const deleteSubmission = async(id:string)=>{


    await supabase
    .from("submissions")
    .delete()
    .eq("id",id);



    loadSubmissions();

  };





return (

<div className="
border
border-gold/10
p-6
mt-8
">


<h2 className="
text-[#F5E6C8]
font-serif
text-xl
mb-6
">

Pending Customer Requests

</h2>




{
loading ?


<p className="text-gray-400">
Loading...
</p>



:


submissions.length===0 ?


<p className="text-gray-400">
No pending submissions
</p>



:


submissions.map(item=>(


<div
key={item.id}
className="
border-b
border-gold/10
py-5
"
>


<div className="
flex
justify-between
"
>


<div>


<h3 className="
text-[#F5E6C8]
">

{item.name}

</h3>


<p className="
text-sm
text-gray-400
">

{item.email}

</p>


<p className="
text-sm
text-gray-400
">

Phone: {item.phone}

</p>


</div>


<span className="
text-yellow-400
text-sm
">

{item.status}

</span>


</div>





<div className="
mt-3
text-sm
text-[#D4C9A8]/60
">


<p>
Jewellery Type:
{item.jewellery_type}
</p>


<p className="mt-2">
Description:
{item.description}
</p>


<p className="mt-2">
Budget:
{item.budget}
</p>


</div>






<div className="
flex
gap-3
mt-5
">


<button

onClick={()=>updateStatus(item.id,"approved")}

className="
flex
items-center
gap-2
px-4
py-2
bg-green-700/30
text-green-300
text-sm
"

>

<Check className="w-4 h-4"/>

Approve

</button>





<button

onClick={()=>updateStatus(item.id,"rejected")}

className="
flex
items-center
gap-2
px-4
py-2
bg-red-700/30
text-red-300
text-sm
"

>

<X className="w-4 h-4"/>

Reject

</button>






<button

onClick={()=>deleteSubmission(item.id)}

className="
flex
items-center
gap-2
px-4
py-2
bg-white/5
text-gray-300
text-sm
"

>

<Trash2 className="w-4 h-4"/>

Delete

</button>



</div>



</div>


))


}



</div>

);


}
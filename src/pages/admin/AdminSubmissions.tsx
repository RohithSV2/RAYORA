import { useEffect, useState } from "react";
import { Check, X, Trash2 } from "lucide-react";
import { supabase } from "../../lib/supabase";


export default function AdminSubmissions() {


  const [submissions,setSubmissions] = useState<any[]>([]);

  const [loading,setLoading] = useState(true);




  async function fetchSubmissions(){


    const {data,error}= await supabase

    .from("submissions")

    .select("*")

    .order(
      "created_at",
      {
        ascending:false
      }
    );



    if(!error){

      setSubmissions(data || []);

    }


    setLoading(false);


  }





  useEffect(()=>{

    fetchSubmissions();

  },[]);







  async function updateStatus(
    id:string,
    status:string
  ){


    await supabase

    .from("submissions")

    .update({
      status
    })

    .eq(
      "id",
      id
    );



    fetchSubmissions();


  }







  async function deleteSubmission(id:string){


    await supabase

    .from("submissions")

    .delete()

    .eq(
      "id",
      id
    );


    fetchSubmissions();


  }







return (

<div>



<h1 className="
font-serif
text-3xl
text-[#F5E6C8]
mb-2
">

Customer Submissions

</h1>



<p className="
text-[#D4C9A8]/40
mb-8
">

Manage jewellery design requests

</p>






{

loading ?


<p className="text-gray-400">

Loading...

</p>



:


submissions.length===0 ?


<p className="text-gray-400">

No submissions found

</p>



:


<div className="space-y-4">



{

submissions.map(item=>(



<div

key={item.id}

className="
border
border-gold/10
p-6
"

>



<div className="
flex
justify-between
mb-4
">



<div>


<h2 className="
text-[#F5E6C8]
text-lg
">

{item.name}

</h2>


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

{item.phone}

</p>



</div>




<span className="
text-yellow-400
text-sm
">

{item.status}

</span>



</div>







<div className="space-y-2">


<p className="text-gray-300">

Jewellery Type:

<span className="text-gold ml-2">

{item.jewellery_type}

</span>

</p>



<p className="text-gray-300">

Budget:

<span className="text-gold ml-2">

{item.budget}

</span>

</p>



<p className="text-gray-400">

{item.description}

</p>



</div>








<div className="
flex
gap-3
mt-5
">



<button

onClick={()=>
updateStatus(
item.id,
"approved"
)
}

className="
flex
items-center
gap-2
px-4
py-2
bg-green-900/30
text-green-300
text-sm
"

>

<Check size={16}/>

Approve

</button>







<button

onClick={()=>
updateStatus(
item.id,
"rejected"
)
}

className="
flex
items-center
gap-2
px-4
py-2
bg-red-900/30
text-red-300
text-sm
"

>

<X size={16}/>

Reject

</button>







<button

onClick={()=>
deleteSubmission(item.id)
}

className="
flex
items-center
gap-2
px-4
py-2
bg-gray-900
text-gray-300
text-sm
"

>

<Trash2 size={16}/>

Delete

</button>




</div>






</div>



))


}



</div>



}



</div>

);


}
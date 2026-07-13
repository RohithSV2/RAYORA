import { useState, useEffect } from 'react';
import { Diamond, Lock, Mail, ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';


export default function AdminLogin({
  onAuth
}: {
  onAuth: () => void
}) {


  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');

  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');



  const ADMIN_EMAIL = "rohithsvernekar2@gmail.com";



  useEffect(()=>{


    const checkSession = async()=>{


      const {
        data:{
          session
        }
      } = await supabase.auth.getSession();



      if(session?.user.email === ADMIN_EMAIL){

        onAuth();

      }


      else if(session){

        await supabase.auth.signOut();

      }


    };



    checkSession();


  },[]);





  const handleLogin = async(
    e:React.FormEvent
  )=>{


    e.preventDefault();


    setLoading(true);
    setError('');



    const {
      data,
      error
    } = await supabase.auth.signInWithPassword({

      email,

      password

    });





    if(error){


      setError(error.message);

      setLoading(false);

      return;


    }





    if(data.user?.email !== ADMIN_EMAIL){



      await supabase.auth.signOut();



      setError(
        "Access denied. Unauthorized admin account."
      );


      setLoading(false);


      return;


    }





    onAuth();


    setLoading(false);



  };






  return (


<div className="
min-h-screen
bg-[#0E0C09]
flex
items-center
justify-center
px-6
">





<div className="
w-full
max-w-md
">





<div className="
text-center
mb-10
">


<Diamond
className="
w-12
h-12
text-gold
mx-auto
mb-4
"
/>



<h1 className="
font-serif
text-3xl
text-[#F5E6C8]
tracking-[0.2em]
">

RAYORA

</h1>



<p className="
text-[#D4C9A8]/40
text-xs
tracking-[0.3em]
mt-2
">

ADMIN PANEL

</p>



</div>







<div className="
border
border-gold/10
p-8
">





{
error &&

<p className="
text-red-400
text-sm
mb-5
text-center
bg-red-900/20
p-3
">

{error}

</p>

}







<form
onSubmit={handleLogin}
className="
space-y-6
"
>






<div>


<label className="
block
text-[#D4C9A8]/50
text-xs
tracking-wide
mb-2
">

EMAIL

</label>



<div className="
relative
">


<Mail
className="
absolute
left-3
top-1/2
-translate-y-1/2
w-4
h-4
text-[#D4C9A8]/30
"
/>



<input

required

type="email"

value={email}

onChange={(e)=>
setEmail(e.target.value)
}

placeholder="admin@rayora.com"

className="
w-full
bg-transparent
border
border-gold/20
pl-10
pr-4
py-3
text-[#F5E6C8]
text-sm
focus:border-gold
focus:outline-none
"

/>


</div>


</div>









<div>


<label className="
block
text-[#D4C9A8]/50
text-xs
tracking-wide
mb-2
">

PASSWORD

</label>



<div className="
relative
">


<Lock
className="
absolute
left-3
top-1/2
-translate-y-1/2
w-4
h-4
text-[#D4C9A8]/30
"
/>



<input


required


type="password"


value={password}


onChange={(e)=>
setPassword(e.target.value)
}


placeholder="••••••••"


className="
w-full
bg-transparent
border
border-gold/20
pl-10
pr-4
py-3
text-[#F5E6C8]
text-sm
focus:border-gold
focus:outline-none
"


/>



</div>


</div>









<button

disabled={loading}

type="submit"


className="
w-full
py-4
bg-gold
text-black
font-medium
tracking-wide
hover:bg-gold-light
transition
flex
items-center
justify-center
gap-2
disabled:opacity-50
"


>


{
loading
?
"Checking..."
:
"Sign In"
}



{
!loading &&
<ArrowRight className="w-4 h-4"/>
}


</button>






</form>







</div>







<button

onClick={()=>{
window.location.hash="#/"
}}

className="
w-full
text-center
text-[#D4C9A8]/30
text-xs
mt-6
hover:text-gold
"

>

← Back to website

</button>





</div>



</div>


  );

}
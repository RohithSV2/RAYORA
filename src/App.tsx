import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Collections from './pages/Collections';
import CustomDesign from './pages/CustomDesign';
import Gallery from './pages/Gallery';
import Careers from './pages/Careers';
import Story from './pages/Story';
import Contact from './pages/Contact';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';



function App() {


  const [route,setRoute] = useState(window.location.hash);

  const [authed,setAuthed] = useState(false);

  const [authChecked,setAuthChecked] = useState(false);




  const ADMIN_EMAIL = "rohithsvernekar2@gmail.com";





  useEffect(()=>{


    const onHash = () => {
      setRoute(window.location.hash);
    };


    window.addEventListener(
      'hashchange',
      onHash
    );





    const checkUser = async()=>{


      const {
        data:{
          session
        }
      } = await supabase.auth.getSession();




      if(
        session?.user.email === ADMIN_EMAIL
      ){

        setAuthed(true);

      }

      else if(session){


        await supabase.auth.signOut();


        setAuthed(false);


      }



      setAuthChecked(true);


    };



    checkUser();






    const {
      data:sub
    } =
    supabase.auth.onAuthStateChange(
      async(_event,session)=>{


        if(
          session?.user.email === ADMIN_EMAIL
        ){

          setAuthed(true);

        }

        else{


          setAuthed(false);


        }


      }
    );





    return ()=>{


      window.removeEventListener(
        'hashchange',
        onHash
      );


      sub.subscription.unsubscribe();


    };



  },[]);







  const isAdmin =
    route.startsWith('#/admin');






  if(isAdmin){



    if(!authChecked){


      return (

        <div className="
        min-h-screen
        bg-[#0E0C09]
        flex
        items-center
        justify-center
        ">


        <div className="
        w-8
        h-8
        border-2
        border-gold
        border-t-transparent
        rounded-full
        animate-spin
        "/>


        </div>

      );


    }




    if(!authed){


      return (

        <AdminLogin

        onAuth={()=>{
          setAuthed(true);
        }}

        />

      );


    }





    return (

      <AdminLayout

      onLogout={()=>{

        supabase.auth.signOut();

        setAuthed(false);

      }}

      />

    );


  }









  const page = route || '#/';

  let content;



  switch(page){


    case '#/':
      content=<Home />;
      break;


    case '#/collections':
      content=<Collections />;
      break;


    case '#/custom-design':
      content=<CustomDesign />;
      break;


    case '#/gallery':
      content=<Gallery />;
      break;


    case '#/careers':
      content=<Careers />;
      break;


    case '#/story':
      content=<Story />;
      break;


    case '#/contact':
      content=<Contact />;
      break;


    default:
      content=<Home />;


  }







  return (

    <div className="min-h-screen bg-[#0E0C09]">


      <Navbar />


      {content}


      <Footer />


    </div>

  );



}


export default App;
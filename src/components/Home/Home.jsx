import React from 'react';
import avatarimage from '../../assets/image-1.png';
;
function Home() {
  return (
    <div className="text-white flex w-full justify-between items-start p-10 md:p-20 bg-blue-900">
        <div className="md:w-2/4 md:pt-10">
        
         <h1 className="text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter"> hey I am Haris </h1>

         <p className="text-sm md:text-2xl tracking-tight">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt veritatis saepe architecto reiciendis, adipisci exercitationem.</p>

         <button className="
  mt-5 md:mt-10 text-white py-2 px-4 text-sm md:text-lg hover:opacity-90 duration-300 hover:scale-105 font-semibold rounded-3xl bg-purple-600
">
  Contact Me
</button>
        </div>
        
        <div><img src={avatarimage} alt="" /></div>
    </div>
  );
}

export default Home;

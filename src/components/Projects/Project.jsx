import React from 'react';
import ProjectCard from './ProjectCard';

const Project = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white">

        <h1 className="py-12 px-8 flex flex-wrap gap-5 font-bold text-5xl justify-center">Projects</h1>
        <div className="py-12 px-8 flex flex-wrap gap-5">
        
        <ProjectCard title="Bloging Website"
        main="this is a bloging website in react js and use use some component libraray "/>
        
        <ProjectCard title="Portfolio Website"
        main="this is a Portfolio website in react js and use use some component libraray "/>
        
        <ProjectCard title="Sopify Clone "
        main="this is a Shopify clone in react js and use use some component libraray "/>

        </div>
        
    </div>
  );
}

export default Project;


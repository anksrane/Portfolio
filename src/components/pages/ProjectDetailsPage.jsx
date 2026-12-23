import React, { useState, useEffect } from 'react';
import {Header} from '../../components';
import {ProjectDetails} from '../../components';
import {Loader as Loading} from '../../components';

function ProjectDetailsPage() {
  useEffect(()=>{
    window.scrollTo(0, 0);
  },[])

  return (
    <>
      <div><Header /></div>  
      <section className='project-details-section'><ProjectDetails /></section>  
    </>
  )
}

export default ProjectDetailsPage
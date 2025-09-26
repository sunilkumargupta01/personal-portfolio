import React from 'react'
import './ProjectsList.css'

const ProjectsList = (props) => {
  return (
    <div className='projectsList'>
      <video src={props.videoUrl} autoPlay loop></video>
      <p className='app'>{props.name}</p>
      <p className='about-app'>{props.about}</p>
      <a href={props.liveLink}><button className='view'>Live</button></a>
      <a href={props.codeLink}><button className=' view code'> Code</button></a>
    </div>
  )
}

export default ProjectsList

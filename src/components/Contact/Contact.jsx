import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div className='contact' id='contact'>
        <p>Contact Me</p>
        <form>
            <input type="text" placeholder=' Full name' />
            <input type="email" placeholder='Email address' />
            <textarea id="message" name="message" rows="4" cols="50" placeholder='Message...'></textarea>
            <button>Send Message</button>
        </form>
    </div>
  )
}

export default Contact

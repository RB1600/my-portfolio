import React, {useState} from 'react'
import "./Contact.css";
import emailJs from "emailjs-com";
const Contact = () => {
  const [Sending, setSending] = useState(false);
    const handleSubmit = (e)=>{
        e.preventDefault();
    setSending(true)
        emailJs.sendForm('service_0cw8sje', 'template_242nkaf', e.target, 'N11ZhYka0z6dMLreh')
        .then((result)=>{
          console.log('Email successfully sent!', result.text);
          alert("Message Sent")
          setSending(false)
        },(error)=>{
          console.log('Failed to send email:', error.text);
          setSending(false)
        });
    }
  return (

     <div className="educationBlock">
          <div className="educationTitle">CONTACT</div>
          <div className="educationContentDesc">
            <span>Lets</span>Work Together
          </div>
          <form class="contactForm" onSubmit={handleSubmit}>
            <h2 class="formTitle">Contact Us</h2>

            <label for="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              class="inputFiledText"
            />

            <label for="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              class="inputFiledText"
            />

            <label for="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Enter your message"
              class="inputFiledText"
            ></textarea>

            <input type="submit" value={Sending?"Sending...":"Send"} class="submitContact" />
          </form>
        </div>
  )
}

export default Contact
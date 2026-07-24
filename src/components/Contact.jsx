import "../styles/contact.css";
import { FaEnvelope, FaPhone, FaLinkedin } from "react-icons/fa";

export default function Contact(){

return(

<section id="contact" className="contact">

<h2>Let's Connect</h2>

<p>

I'm currently looking for Software Engineer and Full Stack Developer opportunities.

</p>

<div className="contact-box">

<div>

<FaEnvelope/>

<h3>Email</h3>

<p>karthikgwda1@gmail.com</p>

</div>

<div>

<FaPhone/>

<h3>Phone</h3>

<p>+91 7899462167</p>

</div>

<div>

<FaLinkedin/>

<h3>LinkedIn</h3>

<p>

linkedin.com/in/karthik-gowda-417077417

</p>

</div>

</div>

</section>

);

}
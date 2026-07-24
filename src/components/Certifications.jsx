import "../styles/certifications.css";

export default function Certifications() {

const certificates=[

"MERN Full Stack Development - DHEE Coding Lab",

"Data Structures and Algorithms using Java - Infosys Springboard",

"Database and SQL - Infosys Springboard",

"Blockchain Fundamentals - Infosys Springboard",

"Complete Web Development Training - Infosys Springboard",

"Full Stack Development Using React JS - Codelab Systems"

];

return(

<section className="certifications" id="certifications">

<h2>Certifications</h2>

<div className="certificate-grid">

{

certificates.map((item,index)=>(

<div className="certificate-card" key={index}>

<h3>{item}</h3>

</div>

))

}

</div>

</section>

);

}
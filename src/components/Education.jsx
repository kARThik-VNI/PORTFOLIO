import "../styles/education.css";

export default function Education(){

const education=[

{

year:"2022 - 2026",

title:"Bachelor of Engineering",

school:"SDM Institute of Technology",

desc:"Computer Science and Engineering"

},

{

year:"2020 - 2022",

title:"Pre-University Course",

school:"SDM PU College",

desc:"Science"

},

{

year:"2020",

title:"SSLC",

school:"Anugraha English Medium School",

desc:"Secondary Education"

}

];

return(

<section id="education" className="education">

<h2>Education</h2>

<div className="timeline">

{

education.map((item,index)=>(

<div className="timeline-item" key={index}>

<div className="circle"></div>

<div className="content">

<h3>{item.title}</h3>

<h4>{item.school}</h4>

<p>{item.desc}</p>

<span>{item.year}</span>

</div>

</div>

))

}

</div>

</section>

);

}
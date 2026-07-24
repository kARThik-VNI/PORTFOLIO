import "../styles/skills.css";

export default function Skills(){

const skills=[

"JavaScript",
"React.js",
"Node.js",
"Express.js",
"MongoDB",
"Python",
"SQL",
"Git",
"GitHub",
"HTML5",
"CSS3",
"Artificial Intelligence",
"Machine Learning",
"Blockchain"

];

return(

<section className="skills" id="skills">

<h2>Technical Skills</h2>

<div className="skills-grid">

{

skills.map((skill,index)=>(

<div className="skill-card" key={index}>

{skill}

</div>

))

}

</div>

</section>

);

}
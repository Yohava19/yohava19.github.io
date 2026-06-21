const text =
"AI Engineer | Machine Learning Engineer | Data Scientist";

let i = 0;

function typing(){
if(i < text.length){
document.getElementById("typing").innerHTML += text.charAt(i);
i++;
setTimeout(typing,70);
}
}

typing();

document.getElementById("darkBtn")
.addEventListener("click",function(){
document.body.classList.toggle("dark");
});

document.getElementById("contactForm")
.addEventListener("submit",function(e){
e.preventDefault();
alert("Message sent successfully!");
});

particlesJS("particles-js",{
particles:{
number:{value:100},
size:{value:3},
move:{speed:2},
line_linked:{
enable:true,
color:"#00f7ff"
},
color:{
value:"#00f7ff"
}
}
});
function openInvite(){

    document.getElementById("intro").style.display="none";

    document.querySelector(".main").style.display="block";

}



let weddingDate = new Date("October 12, 2026 20:00:00").getTime();



setInterval(function(){


let now = new Date().getTime();

let distance = weddingDate - now;


let days = Math.floor(distance / (1000*60*60*24));

let hours = Math.floor(
(distance % (1000*60*60*24))/(1000*60*60)
);


let minutes = Math.floor(
(distance % (1000*60*60))/(1000*60)
);


let seconds = Math.floor(
(distance % (1000*60))/1000
);



document.getElementById("countdown").innerHTML =
days + " Days " +
hours + " Hours " +
minutes + " Minutes " +
seconds + " Seconds";


},1000);
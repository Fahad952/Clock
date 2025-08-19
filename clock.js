 let clock = document.querySelector("#clock");
let stopwatch = document.querySelector("#stopwatch");

let ghori = document.querySelector("#ghori");
let thamaGhori = document.querySelector("#thamaghori")

stopwatch.addEventListener("click",()=>{
    ghori.classList.toggle("d-none");
    thamaGhori.classList.toggle("d-block");
});
clock.addEventListener("click",()=>{
    ghori.classList.remove("d-none");
    thamaGhori.classList.remove("d-block");
});

let time = document.querySelector("#ghori h4");
let condtn = document.querySelector("#ghori small");
let tarikh = document.querySelector("#ghori p");


function loadTime(){
    let date = new Date();

    let h = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
    let m = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
    let s = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();

    time.textContent = `${h} : ${m} : ${s}`;

    if(h > 12){
        h -= 12;
        condtn.innerHTML = "PM";
        if(h === 0){
            h = 12 ;
        }
    }else{
        condtn.innerHTML = "AM";
    }

    switch(date.getDay()){
        case 0 :
            tarikh.innerHTML = "Sun" +" / "+ date.getMonth() +" / "+ date.getFullYear();
        break;
         case 1 :
            tarikh.innerHTML = "Mon" +" / "+ date.getMonth()+  " / " + date.getFullYear();
        break;
         case 2 :
            tarikh.innerHTML = "Tues" +" / "+ date.getMonth() +" / "+ date.getFullYear();
        break;
         case 3 :
            tarikh.innerHTML = "Wed" +" / "+ date.getMonth() +" / "+ date.getFullYear();
        break;
         case 4 :
            tarikh.innerHTML = "Thu"  +" / " + date.getMonth() +" / "+ date.getFullYear();
        break;
         case 5 :
            tarikh.innerHTML = "Fri" +" / "+ date.getMonth() +" / "+ date.getFullYear();
        break;
         case 7 :
            tarikh.innerHTML = "Satur" +" / "+ date.getMonth() +" / "+ date.getFullYear();
        break;
    }
}
setInterval(loadTime,1000);

let timer = document.querySelector("#thamaghori p");
let start = document.querySelector("#thamaghori #start");
let stop = document.querySelector("#thamaghori #stop");
let refresh = document.querySelector("#thamaghori #refresh");

let hours,minit,sicound;
hours = 0;
minit = 0;
sicound = 0;
let cuurrent = null;

function stopwatch2(){
    let ho = hours < 10 ? "0"+ hours : hours;
    let mi = minit < 10 ? "0"+ minit : minit;
    let se = sicound < 10 ? "0"+ sicound : sicound;

    timer.textContent = ho +" . "+ mi +" . "+ se;
}
function nexttimer(){
    sicound++
    if(sicound == 60){
        minit++
    }else if(minit == 60){
        hours++
    }
    stopwatch2()
}

start.addEventListener("click",()=>{
     cuurrent = setInterval(nexttimer,1000)
});

stop.addEventListener("click",()=>{
    clearInterval(cuurrent);
    cuurrent = null;
});
refresh.addEventListener(()=>{
    cuurrent = null;
    clearInterval(cuurrent);
    hours = 0;
    minit = 0;
    sicound= 0 ;
    stopwatch2()
})
const days = document.getElementById('days')
const hours = document.getElementById('hours')
const minutes = document.getElementById('minutes')
const seconds = document.getElementById('seconds')

function updatetime(){
    const currentyear=new Date().getFullYear();
const newyear= new Date(`January ${currentyear+1} 00:00:00`);
//get the current date
const currentdate= new Date();

// To find how many days, below line give the day,min,se,hrs in millisecons value
const diff = newyear-currentdate;
/*
1000ms = 1s
60s = 1m
60m = 1hr
24hrs = 1day
*/
const d=Math.floor(diff/1000/60/60/24);
const h=Math.floor((diff/1000/60/60)%24);
const m=Math.floor((diff/1000/60)%60);
const s=Math.floor((diff/1000)%60);


days.innerHTML=d<10?"0"+d:d;
hours.innerHTML=h<10?"0"+h:h;
minutes.innerHTML=m<10?"0"+m:m;
seconds.innerHTML=s<10?"0"+s:s;

console.log(days.value)
}

// call the fuction every 1sec
setInterval(updatetime,1000);




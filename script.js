let progress=document.querySelector('.progress-bar');
let progressPercent=document.querySelector('#progress-percent');
let seconds=5;
let count=0;

let interval=setInterval(()=>{
    if(count<=99){
        count++;
        progress.style.width=`${count}%`;
        progressPercent.textContent=`${count}%`;
    }else{
        clearInterval(interval);
        document.querySelector("h3").textContent="Download Completed";
    }

},(seconds*1000)/100);
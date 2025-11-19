let greenline = document.querySelector(".greenline");
let btn  = document.querySelector("button");
let h1 = document.querySelector(".bottom h1")


let percent = 0;

btn.addEventListener("click",function(){
    btn.style.pointerEvents = "none";
   let randomSpeed = Math.floor(Math.random() * 100)+20; 
   let int = setInterval(() => {
    percent++
    greenline.style.width = `${percent}%`;
    h1.innerHTML = `${percent}%`;
   }, randomSpeed);
   
    console.log("hello");
    console.log(randomSpeed);
    console.log(`the download takes ${randomSpeed / 10} Seconds`);


    setTimeout(()=>{
        clearInterval(int);
        btn.style.pointerEvents = "none";
        
    },randomSpeed * 100)

    
})
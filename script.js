


const timei =()=>{

    
   let data =  new Date().toLocaleTimeString();
   document.getElementById("p").innerText=data;

}

const interval = setInterval(()=>{
timei();
})

setTimeout(()=> clearInterval(interval), 60000)


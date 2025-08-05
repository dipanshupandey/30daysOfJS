window.addEventListener("keydown",(event)=>{
const keyCode=event.keyCode;
const audio=document.querySelector(`audio[data-key="${keyCode}"]`);    
 const key = document.querySelector(`.key[data-key="${keyCode}"]`);

if(!audio||!key) return ;

audio.currentTime=0
audio.play();
key.classList.add("scale-110","ring-4", "ring-yellow-300");
setTimeout(()=>{
key.classList.remove("scale-110","ring-4", "ring-yellow-300");
},110);

});
let arr = ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E']
let a = document.getElementById("bg")
function colorFlipper(){
    let color1="#"
for(let i=1;i<=6;i++){
    let ran = Math.floor(Math.random()*15)
    color1 += arr[ran] 
   }
    a.innerHTML = color1
    return document.body.style.backgroundColor =  color1    
}
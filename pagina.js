let contatore=0
let num=0
function aumenta(){
    contatore++
   document.getElementById('num')=contatore
   
     if(Number(num)>10){
        alert("limite raggiunto")
    }
    
}
function diminuisci(){
  contatore=contatore-1
   document.getElementById('num')=contatore
    if(Number(num)<0){
        alert("limite raggiunto")
    }
   
}
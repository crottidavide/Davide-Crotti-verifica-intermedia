let contatore=0

function aumenta(){
    contatore++
   document.getElementById(num)=contatore
    if(num<0){
        alert("limite raggiunto")
    }
     if(num>10){
        alert("limite raggiunto")
    }
    
}
function diminuisci(){
  contatore=contatore-1
   document.getElementById(num)=contatore
    if(num<0){
        alert("limite raggiunto")
    }
     if(num>10){
        alert("limite raggiunto")
    }
}
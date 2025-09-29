//al click sul bottone l'immagine cambia e diventa accesa e sul tasto esce la scritta spegnimi

 const bottone = document.getElementById ("interruttore")
 const lampadina = document.getElementById ("lampadina")

const lampSpenta = "./img/white_lamp.png"
const lampAccesa = "./img/yellow_lamp.png"

 bottone.addEventListener('click', function() {
    if (lampadina.src.includes(lampSpenta)) {
        lampadina.src = lampAccesa;
        bottone.textContent = "SPEGNIMI";
    } else {
         lampadina.src = lampAccesa;
        bottone.textContent = "SPEGNIMI";
    } 
 })



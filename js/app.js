const btn = document.getElementById("btn-menu-movil");
const menuMovil = document.getElementById("menu-movil");

const enlacesMovil = menuMovil.querySelectorAll("a");

btn.addEventListener("click", function() {
  menuMovil.classList.toggle("hidden");
});

enlacesMovil.forEach(function(enlace){
    enlace.addEventListener("click", function(){
        menuMovil.classList.add("hidden");
    });
});
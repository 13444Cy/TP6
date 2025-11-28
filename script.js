
var title = document.querySelector('.paragraph');
title.innerText = "Le titre a été modifié via JS";
title.style.color = "lightblue";
title.style.textalign = "center";

var div = document.getElementById('div');
div.addEventListener('click', function() {
  title.innerText = "Un clic a été détecté";
});
/*Name this external file gallery.js*/

function upDate(previewPic){
    x=document.getElementById("image");
    x.style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById("image").innerHTML=previewPic.alt;
}

function unDo(){
    x=document.getElementById("image");
    x.style.backgroundImage = "url('')";
    document.getElementById("image").innerHTML="Hover over an image below to display here."; 
}

function addAttribute() {
  console.log("The onload event fired successfully");
  document.getElementById("nom_fonction").innerHTML = "The function called is addAttribute";

  images = document.getElementsByClassName("preview");

  for (i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", i + 1);
    console.log("Attribut tabindex ajouté à l’image n°" + (i + 1));
  }
}
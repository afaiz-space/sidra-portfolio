/* Typing effect for UX/UI Designer */
function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("active");
}

const text = "UX/UI Designer";
let index = 0;
let isDeleting = false;

function typing(){

  const element = document.querySelector(".typing");

  if(!isDeleting){
    element.textContent = text.substring(0, index + 1);
    index++;

    if(index === text.length){
      isDeleting = true;
      setTimeout(typing, 1500); // pause after full text
      return;
    }
  } 
  else{
    element.textContent = text.substring(0, index - 1);
    index--;

    if(index === 0){
      isDeleting = false;
    }
  }

  setTimeout(typing, isDeleting ? 120 : 180); 
}

typing();
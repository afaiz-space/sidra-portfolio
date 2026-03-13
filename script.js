
const text = "UX/UI Designer";
let index = 0;

function typing(){
    if (index < text.length){
        document.querySelector(".typing").textContent += text.charAt(index);
        index++;
        setTimeout(typing, 100);
    }
}

typing();

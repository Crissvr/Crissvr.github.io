function scrollToElement(elementSelector, instance = 0){
    //Select all elements that match the given selector
    const elements = document.querySelectorAll(elementSelector);
    //Check if there are element matching the selector and if the requested instance exists
    if (elements.length > instance){
        //Scroll to the specified instance of the element
        elements[instance].scrollIntoView({ behavior: 'smooth' });
    }
}

const link1 = document.getElementById("link1")
const link2 = document.getElementById("link2")
const link3 = document.getElementById("link3")
const link4 = document.getElementById("link4")
const toTop = document.querySelector(".to-top")

link1.addEventListener('click', () =>{
    scrollToElement('.header');
});

link2.addEventListener('click', () =>{
    //Scroll to the second element with "header" class
    scrollToElement('.header', 1);
});

link3.addEventListener('click', () =>{
    //Scroll to the thrid element with "header" class
    scrollToElement('.header', 2);
});

link4.addEventListener('click', () =>{
    scrollToElement('.column');
});

window.addEventListener("scroll", () => {
    if(window.pageYOffset > 100) {
        toTop.classList.add("active");
    } else {
        toTop.classList.remove("active");
    }
});
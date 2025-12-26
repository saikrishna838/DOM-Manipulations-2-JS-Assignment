let myContainer = document.getElementById("myContainer");

let input = document.createElement("input");
input.type = "checkbox";
input.id = "myCheckbox";
myContainer.appendChild(input);

let label = document.createElement("label");
label.htmlFor = "myCheckbox";
label.textContent = "Color the heading element";
myContainer.appendChild(label);

let heading = document.createElement("h1");
heading.textContent = "heading Element";
myContainer.appendChild(heading);

input.addEventListener("change", function(){
    heading.classList.toggle("colored");
    
    if(input.checked) {
        heading.style.background = "#184b73";
        heading.style.color= "#ffffff";
        label.textContent = "Heading ElementColored!";
    } else {
        heading.style.backgroundColor= "";
        heading.style.color = "";
        label.textContent = "Color the heading element"; 
    }
});
let home = document.getElementById("homes");
let cloth = document.getElementById("cloths");
let review = document.getElementById("reviews");
let blog = document.getElementById("blogs");
let contact = document.getElementById("contacts");
let login = document.getElementById("login");
let button = document.getElementById("btn");

cloth.addEventListener("click", function(){
    home.style.color="black";
    cloth.style.color="red";
    review.style.color="black";
    blog.style.color="black";
    contact.style.color="black";


})


review.addEventListener("click", function(){
    home.style.color="black";
    cloth.style.color="black";
    review.style.color="red";
    blog.style.color="black";
    contact.style.color="black";
})



login.addEventListener("click", function(){
    let log = document.querySelector("#log").style.display="block";
 
})

let btn = document.getElementById("btn");

btn.addEventListener("click", function(){
    let logname = document.getElementById("logname");
    let pass = document.getElementById("pass");

    if(logname.value == "" || pass.value == ""){
        alert("Please Enter Email Password")
    }else{
        alert("You Loged In")
        document.querySelector("#log").style.display="none";
    }

})

let submit = document.getElementById("submit");

submit.addEventListener("click", function(){
    console.log("submit");
    let name = document.getElementById("name");
    let number = document.getElementById("number");

    console.log(name.value);
    if(name.value == "" || number.value == ""){
        alert("Please Enter Name and Password")
    }else{
        alert("Thanks for connecting")
    }
})
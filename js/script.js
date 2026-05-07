const username = document.querySelector("#username")
const email = document.querySelector("#email")
const password = document.querySelector("#password")
const confirmpassword = document.querySelector("#confirm-password")
const button = document.querySelector("#signup")



// error message

function showerror(input, message){
    let formfield = input.parentElement;
    formfield.className = " form-field error";
    let small = formfield.querySelector("small");
    small.innerText = message;
}

// success message

function showsuccess(input){
     let formfield = input.parentElement;
    formfield.className = "form-field success";

    let small = formfield.querySelector("small")
    small.innerText = "";
}

// email validation 

function validationemail(input){
   
const re = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;

 if(re.test(input.value.trim())){
    showsuccess(input);
 }else{
    showerror(input, "Email is not valid");
 }

}


// check length 

function checklength(input, min, max){
    if(input.value.length < min){
        showerror(input, `${capital(input)} must be at least ${min} characters`)

    }else if(input.value.length > max){
        showerror(input , ` ${capital(input)} must be less than ${max} characters`)

    }else{
 
        showsuccess(input)
    }
}

// first error latter capital

function capital(input){
    return input.id.charAt(0).toUpperCase() + input.id.slice(1) ;
}

function checkrequired(array){
    array.forEach((input) =>{
        if(input.value.trim() === ""){
            showerror(input, `${capital(input)} is required`);
        }
        else{
            showsuccess(input)
        }
    })
}


// password maching

function passwordmatch(input1, input2){

    if(input2.value.trim() === ""){
        showerror(input2, "Confirm password is required");

    }else if(input1.value !== input2.value){
        showerror(input2, "Password do not match");

    }else{
        showsuccess(input2);
    }
}

username.addEventListener("input", () => {
    checklength(username, 6, 20);
});

email.addEventListener("input", () => {
    validationemail(email);
});

password.addEventListener("input", () => {
    checklength(password, 12, 30);
});

confirmpassword.addEventListener("input", () => {
    passwordmatch(password, confirmpassword);
});


// event listener 

button.addEventListener("click", (e)=>{
    e.preventDefault()

    

   checkrequired([username, email, password, confirmpassword]);
   checklength(username, 6, 20);
   checklength(password, 12, 30);
   validationemail(email)
   passwordmatch(password, confirmpassword)

   let error = document.querySelectorAll(".error")

   if(error.length === 0){
    username.value = "";
    email.value = "";
    password.value = "";
    confirmpassword.value = "";
   }
})
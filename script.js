let form=document.getElementById("form")
let toogleMood=document.querySelector('.toogle-dark');
let icon=document.querySelector('i')
let body=document.body;
let formName=document.getElementById('name')
let formEmail=document.getElementById('email')
let formPassword=document.getElementById('password')
let formAge=document.getElementById('age')
let formBtn=document.querySelector('.btn')
 //span error
 let validAll=document.querySelector(".valid_all")
 let eName=document.querySelector(".c_name")
 let eEmail=document.querySelector(".c_email")
 let ePassword=document.querySelector(".c_password")
 let eAge=document.querySelector(".c_age")

 function messageError(input,e){
input.addEventListener("input", function(){
    //e.style.display="none";
    e.innerHTML="";

    })
 }

 //vallidation
form.addEventListener("submit",function(e){
    e.preventDefault();
    let isvalid=true;
    if(formName.value=== ""){
    //eName.style.display="block";
    eName.innerHTML="Enter your Name";
    eName.style.color='red'
    let isvalid=false;
   
    }
    else if (!isNaN(formName.value)){
   //eName.style.display="block";
   eName.innerHTML="Enter Valid Name";
   eName.style.color='red'
   isvalid=false;
    }
else {
   //eName.innerHTML="Valid Name";
   //eName.style.color='green' 
   //let isvalid=true;
}
    if(formEmail.value=== ""){
     //eEmail.style.display="block";
     eEmail.innerHTML="Enter your Email";
     eEmail.style.color='red'
    isvalid=false;
    }
else {
    // eEmail.innerHTML="Valid Email";
    // eEmail.style.color='green'
    //let isvalid=true;
}
    if(formPassword.value=== "" ){
     //ePassword.style.display="block";
     ePassword.innerHTML="Enter your Valid Password";
     ePassword.style.color='red'
     isvalid=false;
    }
    else {
    if (formPassword.value.length<8){
    //ePassword.style.display="block";
    ePassword.innerHTML="Enter your valid password greater than 8 charcter";
    ePassword.style.color='red'
    isvalid=false;
    }
}
    if(formAge.value=== "" ){
   //eAge.style.display="block";
   eAge.innerHTML="Enter your Age";
   eAge.style.color='red'
   isvalid=false;
    }
   else {
   if(formAge.value<=0){
    //eAge.style.display="block";
    eAge.innerHTML="Enter Valid Age";
    eAge.style.color='red'
    isvalid=false;
    }
}
if(isvalid){
    validAll.innerHTML="Login successful";
}


messageError(formName,eName);
messageError(formEmail,eEmail);
messageError(formPassword,ePassword);
messageError(formAge,eAge);

if(isvalid){
validAll.innerHTML="Login successful";
validAll.style.color="green";
validAll.style.fontSize="20px";
setTimeout(()=>{
    form.submit();
},5000)
  
}

})

//dark mode


// toogleMood.addEventListener('click',function(){
// body.classList.toggle('dark_mood')
// if(body.classList.contains('dark_mood')){
// toogleMood.innerHTML='<i class="fa-solid fa-moon" style="color: rgb(0, 0, 0);  font-size: 30px;"></i>'
// }
// else {
//  toogleMood.innerHTML='<i class="fa-solid fa-sun" style="color: rgb(245, 166, 29); font-size: 30px;"></i>'   
// }
// })

toogleMood.addEventListener('click',function(){
body.classList.toggle('dark_mood')
if(body.classList.contains('dark_mood')){
icon.classList.add('fa-moon')
icon.classList.remove('fa-sun')
}
else {
icon.classList.remove('fa-moon')
icon.classList.add('fa-sun')
}
})






























var main=document.querySelector('.main')
var input = document.getElementById('inp')
var inner=document.querySelector('.inner-box')
var password=""

function add(){
   var lower = 'abcdefghijklmnopqrstuvwxyz'
   var upper='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
   var num='1234567890'
   var symbols='!@#$%^&*_-\|'


var all=""
var length=8

if(document.getElementById('upper').checked )all+=upper
if(document.getElementById('lower').checked )all+=lower
if(document.getElementById('symbols').checked )all+=symbols
if(document.getElementById('num').checked )all+=num

if(all===""){
    alert("Please select atleast one option")
    return;
}

var lengthInput=document.getElementById('length').value
var length=parseInt(lengthInput) 
password =""
for(var i = 0; i < length;i++){
     var random = Math.floor(Math.random() *all.length)
     password+= all[random]
}
input.style.border = '2px solid green'
input.value=password
console.log(password);
}

function copy() {
  if (password) {
    navigator.clipboard.writeText(password)
    .then(function(){
      alert("Password copied to clipboard ✅");
    })
    .catch(function(err){
      console.error("failed to copy:",err)
    })
  } else {
    alert("No password generated yet ❌");
  }
}


var lengthSlider = document.getElementById('lengthSlider');
var lengthBox = document.getElementById('length');

lengthSlider.addEventListener("input", function () {
  lengthBox.value = lengthSlider.value;
});
lengthBox.addEventListener("input", function () {
  lengthSlider.value = lengthBox.value;
});


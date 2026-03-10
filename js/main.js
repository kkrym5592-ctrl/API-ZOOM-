/*(function getApi(){
  xhttp = new XMLHttpRequest;
   xhttp.onreadystatechange = function(){
    if(this.readyState ==4 && this.status ==200){
      var element = this.responseText;
      var faav = JSON.parse(element);
      var data = faav.products;
      var myText = ""

 for (i=0 ; i<data.length ; i++){

   var cartoona = `
       <div class="col-md-4 mb-4 text-center">
       <img src= "${data[i].images}" class= 'img-fluid'>
       <h2>${data[i].category}</h2>
       <h5>${data[i].title}</h5>
       <h5>${data[i].price}$</h5>
 
 
     </div>
     `;
    
     myText = myText + cartoona
 }
    document.querySelector(".test").innerHTML = myText;
    }
   }

xhttp.open("GET","https://dummyjson.com/products",true);
xhttp.send();

})();*/


  fetch("https://dummyjson.com/products")
   .then( function(element){
    return element.json();
  })
  
    .then( function(saad){
  var data = saad.products;
    var myText = ""

 for (i=0 ; i<data.length ; i++){

   var cartoona = `
       <div class="col-md-4 mb-4 text-center">
       <img src= "${data[i].images}" class= 'img-fluid' style = "hight: 350px">
       <h2>${data[i].category}</h2>
       <h5>${data[i].title}</h5>
       <h5>${data[i].price}$</h5>
       <buttom class = "btn btn-primary">click<buttom>

 
 
     </div>
     `;
    
     myText = myText + cartoona
 }
    document.querySelector(".test").innerHTML = myText;
  
    } );


/*(async function getApi() {

  var element = await fetch("https://dummyjson.com/products");

  var mano = await element.json();
  var data = mano.products;
 var myText = ""

 for (i=0 ; i<data.length ; i++){

   var cartoona = `
       <div class="col-md-4 mb-4 text-center">
       <img src= "${data[i].images}" class= 'img-fluid'>
       <h2>${data[i].category}</h2>
       <h5>${data[i].title}</h5>
       <h5>${data[i].price}$</h5>
 
 
     </div>
     `;
    
     myText = myText + cartoona
 }
    document.querySelector(".test").innerHTML = myText;
})();*/
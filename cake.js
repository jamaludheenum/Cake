
//flavour changing




const cakes=[
    {
        name:"Vanilla Wedding Elegance",
        desc:"Three-tier masterpiece with delicate floral decorations and rose gold accents. Perfect for your dream wedding.",
        price:450,
        img:"./cake images/img 1.jpg"
    },
    {
        name:"Chocolate Ganache Luxury",
        desc:"Rich dark chocolate with glossy ganache drip, decorated with fresh berries and gold leaf.",
        price:85,
        img:"./cake images/img 2.jpg"
    },
    {
        name:"Red Velvet Dream",
        desc:"Classic red velvet layers with cream cheese frosting, showcasing beautiful red layers inside.",
        price:75,
        img:"./cake images/img 3.jpg"
    },
    {
        name:"Strawberry Shortcake",
        desc:"Light and airy with layers of fluffy cream and fresh strawberries. A summer favorite.",
        price:70,
        img:"./cake images/img 4.jpg"
    },
    {
        name:"Lemon Drizzle Delight",
        desc:"Zesty lemon bundt cake with glossy glaze, garnished with candied lemon slices.",
        price:65,
        img:"./cake images/img 5.jpg"
    },
    {
        name:"Rustic Carrot Cake",
        desc:"Moist carrot cake with cream cheese frosting, topped with walnuts and edible flowers.",
        price:70,
        img:"./cake images/img 6.jpg"
    },
    {
        name:"Black Forest Classic",
        desc:"Traditional layers of chocolate sponge, whipped cream, and cherries with chocolate shavings.",
        price:80,
        img:"./cake images/img 7.jpg"
    },
    {
        name:"Tiramisu Elegance",
        desc:"Coffee-soaked ladyfingers with mascarpone cream, dusted with cocoa and chocolate curls.",
        price:85,
        img:"./cake images/img 8.jpg"
    },
    {
        name:"Rainbow Celebration",
        desc:"Vibrant six-layer rainbow cake with smooth white frosting and rainbow sprinkles.",
        price:90,
        img:"./cake images/img 9.jpg"
    },
    {
        name:"Berry Cheesecake",
        desc:"Creamy New York style cheesecake topped with fresh mixed berries and berry compote.",
        price:75,
        img:"./cake images/img 10.jpg"
    },
    {
        name:"French Opera",
        desc:"Sophisticated layers of chocolate, coffee, and almond with glossy chocolate glaze and gold leaf.",
        price:90,
        img:"./cake images/img 11.jpg"
    },
    {
        name:"Tres Leches",
        desc:"Moist sponge soaked in three milks, topped with whipped cream and cinnamon.",
        price:70,
        img:"./cake images/img 12.jpg"
    },
    {
        name:"Funfetti Birthday",
        desc:"Festive vanilla cake loaded with colorful sprinkles throughout, perfect for birthdays.",
        price:65,
        img:"./cake images/img 13.jpg"
    },
     {
        name:"Caramel Macchiato",
        desc:"Coffee-flavored layers with caramel buttercream, caramel drip, and chocolate covered coffee beans.",
        price:90,
        img:"./cake images/img 14.jpg"
    },
    {
        name:"Rose & Pistachio",
        desc:"Exquisite pistachio layers with rose buttercream, candied rose petals, and edible flowers.",
        price:100,
        img:"./cake images/img 15.jpg"
    },
    

];

document.addEventListener("DOMContentLoaded",function(){
    const cakeContainer=document.getElementById("cakeContainer");
    cakeContainer.innerHTML=cakes.map(cake=>`<div class="col-lg-4 col-md-6 ccc "><div class="prdct-container mb-4 whole-cake">
    <div class="cakeImg">
    <img src="${cake.img}" alt="" class="rounded float-start"></div>
    <div class="contentOfCake ">
      <h5>${cake.name}</h5>
      <p>${cake.desc}</p>
    </div>
    <div class="priceCart p-3">
      <h4 class="price">$ ${cake.price}</h4>
      <button class="btn btn-danger cb">Add to cart</button>
    </div>
  </div></div>`).join("");



document.querySelectorAll(".cb").forEach((btn,index)=>
{
    btn.addEventListener("click",function(){
        let selected=cakes[index]
        addtoCart(selected);
    })
})


})
//array for cart..................
let cart=[];


function addtoCart(selected)
{
    let existing=cart.find(item=>item.name===selected.name);
    if(existing)
    {
      existing.quantity+=1;
    }else{
        cart.push({...selected,quantity:1})
    }
    updateCUI();
    cartalert(`  ${selected.name} added to cart!`)
}



 //update CUI....................................................
function updateCUI(){
    const cartList=document.querySelector(".cartList")
    cartList.innerHTML="";
    let sum=0;
    let totalItem=0;
    
    cart.forEach((item, index)=>{
        const totalPrice=item.price*item.quantity;

        sum+=totalPrice;
        totalItem+=item.quantity;

        cartList.innerHTML+=`<div class="item">
       <div class="image"><img src="${item.img}" alt=""></div>
       <div class="name">${item.name}</div>
         <div class="totalPrice">${totalPrice}</div>
        <div class="changeQ">
         <button class="less" data-index="${index}" >-</button>
         <span>${item.quantity}</span>
         <button class="add" data-index="${index}">+</button>
         </div><i class="fa-solid fa-trash removeB" ></i>
     </div>`;
    })

    const totalcart=document.getElementById("totalamt")
    totalcart.innerText=sum;
    const badge=document.querySelector(".badge");
    badge.textContent=totalItem;
    if(totalItem<=0)
    {
        badge.style.display="none"
    }
    else{
         badge.style.display="inline-block"
    }

    
}


//add and  less.......................................
const cartList = document.querySelector(".cartList");
const removeB=document.querySelector(".removeB");
cartList.addEventListener("click", function(e) {
    if (e.target.classList.contains("add")) {
        const index = e.target.dataset.index;
        cart[index].quantity += 1;
        updateCUI();
    } else if (e.target.classList.contains("less")) {
        const index = e.target.dataset.index;
        cart[index].quantity -= 1;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1); 
        }
        updateCUI();
    }
       else if (e.target.classList.contains("removeB"))
     {
         const index = e.target.dataset.index;
       cart.splice(index, 1); 
        updateCUI();
     }
 
     
});

//my cart section..........................

let cartButton=document.querySelector('.forCartIcon');
let closebtn=document.querySelector('.close');

//open and close cart section

cartButton.addEventListener("click",function(){
document.body.classList.toggle('open');
})

closebtn.addEventListener("click",function(){
document.body.classList.remove('open');
})




//for alert.....................................
function cartalert(message){
    const CA=document.createElement('div');
    CA.className='cart-alert';
    CA.innerHTML= `
        <span class="tick-icon">
            <i class="fa-regular fa-circle-check"></i>
        </span>   
        ${message}
    `;
    
    document.body.appendChild(CA)

    //for showing

    setTimeout(()=>{
        CA.classList.add("show"),10
    })

    setTimeout(()=>CA.classList.remove("show"),3000)
}



//searching..............................
const searchInput=document.getElementById("searchInput")

const searchBtn=document.getElementById("searchBtn");
// const cakeContainer=document.getElementById("cakeContainer");

function displayCakes(cakeArray){
    cakeContainer.innerHTML=cakeArray.map(cake=>
        `
    <div class="col-lg-4 col-md-6 mb-4 whole-cake">
      <div class="cakeImg">
        <img src="${cake.img}" alt="" class="rounded float-start">
      </div>
      <div class="contentOfCake p-3">
        <h5>${cake.name}</h5>
        <p>${cake.desc}</p>
      </div>
      <div class="priceCart p-3">
        <h4 class="price">$ ${cake.price}</h4>
        <button class="btn btn-danger cb">Add to cart</button>
      </div>
    </div>
  `
    ).join("");

    document.querySelectorAll(".cb").forEach((btn,index)=>
    {
       btn.addEventListener("click",function(){
        let selected=cakeArray[index];
        addtoCart(selected);
       })
    })
}




//user search

searchInput.addEventListener("input",function(){
     let query=searchInput.value.toLowerCase().trim();
    if(query==="")
    {
        displayCakes(cakes);
        return
    }
    let searched=cakes.filter(cake=>
        cake.name.toLowerCase().trim().includes(query)||
        cake.desc.toLowerCase().includes(query)
    )
    
    if(searched.length>0){
        displayCakes(searched);
    }
    else{
        cakeContainer.innerHTML=`<h3 class="text-center text-danger">No cakes found!</h3>`
    }
})







//user click search button

searchBtn.addEventListener("click",function(){
    let query=searchInput.value.toLowerCase().trim();
    if(query==="")
    {
        displayCakes(cakes);
        return
    }
    ///now i have to filter cake by searched name or desc.......
    let searched=cakes.filter(cake=>
        cake.name.toLowerCase().trim().includes(query)||
        cake.desc.toLowerCase().includes(query)
    )
    
    if(searched.length>0){
        displayCakes(searched);
    }
    else{
        cakeContainer.innerHTML=`<h3 class="text-center text-danger">No cakes found!</h3>`
    }
})

//custom cake form............................

document.addEventListener("DOMContentLoaded",function(){


    (function (){
        'use strict';
        const form=document.getElementById("customOrderForm");
        const successAlert=document.getElementById("orderSuccess");
        const submitBtn =document.getElementById("orderSubmit");
    
        form.addEventListener("submit",function(event){
            event.preventDefault();
            event.stopPropagation();
    
            if(!form.checkValidity()){
                form.classList.add("was-validated");
                return;
            }
    
            submitBtn.disabled=true;
            submitBtn.textContent='sending...';
    
            setTimeout(()=>{
                successAlert.classList.remove("d-none");
                form.reset();
                form.classList.remove("was-validated");
                submitBtn.disabled=false;
                submitBtn.textContent="Send Request"
            },1200);



                setTimeout(() => {
  successAlert.classList.add("d-none");
}, 4000);
        })
    
    })();
//contact form.......................................................


(function(){
'use strict';
const contactForm=document.getElementById("contactForm");
const cSubmit=document.getElementById("cSubmit");
const cAlert=document.getElementById("cAlert");

contactForm.addEventListener("submit",function(event){


    event.preventDefault();
    event.stopPropagation();
    if(!contactForm.checkValidity())
    {
        contactForm.classList.add("was-validated")
        return;
    }

    cSubmit.textContent="Sending...."
    cSubmit.disabled=true;

    let cus={
                name:document.getElementById("namec").value,
                email:document.getElementById("emailc").value,
                message:document.getElementById("messagec").value
            };
        
  ///send email via emailjs......................

      
        
        
      

      emailjs
      .send("service_mpi9ng9","template_o3ku5sl",cus)
      .then((response)=>{
        console.log("success!");
        cAlert.classList.remove("d-none")
          contactForm.reset();
        contactForm.classList.remove("was-validated")
        
    })
    .catch((error)=>{
        console.log("failed",error);
        alert("failed to send email. please try agin.");
        
    })
  .finally(()=>{
  cSubmit.textContent="Send message"
        cSubmit.disabled=false;
         setTimeout(() => {
                cAlert.classList.add("d-none"); 
            }, 4000);
  })

})

})();

})


//checkout..................................................
const totalButtonn= document.querySelector(".total");
const modalTotal=document.getElementById("modalTotal");
const totalSpan = document.getElementById('totalamt');

totalButtonn.addEventListener("click",()=>{
    modalTotal.textContent='$' + totalSpan.textContent;
})
document.getElementById('checkoutForm').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!this.checkValidity()) {
    e.stopPropagation();
    this.classList.add('was-validated'); 
    return;
  }
  alert('🎉 Order placed successfully!')
  this.reset();
  this.classList.remove("was-validated")

  //now closingthe modall......

  const modal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
modal.hide();


cart = [];
 updateCUI();
})
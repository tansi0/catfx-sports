let subTotal = document.querySelector("#sub-total");
let shipping = document.querySelector("#shipping");
let tax = document.querySelector("#tax");
let buy = document.querySelector("#buy-now");
let buyNew = document.querySelector("#buy-now1");
let total = document.querySelector("#total");
let sub = document.querySelector("#sub");
let column1 = document.querySelector("#column1");
// let button = document.querySelector(".bnt1");
let myFrom = document.querySelector("#myForm");
let closebtn =  document.querySelector(".closebtn");
let myTimer;
let newSubTotal = 40000.0;
let newShipping = 400.0;
let newTax = 1200.0;
let newSub = 1;

let newTotal = 41600.0;

buy.addEventListener("click", function () {
  subTotal.innerHTML = newSubTotal;
  shipping.innerHTML = newShipping;
  tax.innerHTML = newTax;
  sub.innerHTML = newSub - 1;
  total.innerHTML = newTotal;
  column1.innerHTML = "";
  buy.innerHTML = "";
  sub.innerHTML = "";
});

buyNew.addEventListener("click", function () {
  column1.innerHTML = "";
  buy.innerHTML = "";
  sub.innerHTML = "";
});

// closebtn.addEventListener("click", function () {
//   myForm.style.display = "none";
// });


// button.addEventListener("click", function () {
//   button.style.color = " #fff ";
//     button.style.background = " #61b15a";

// });
<script>
        $(document).ready(function() {
  $(window).on("scroll", function() {
    console.log($(this).scrollTop())
    if($(this).scrollTop() >= 30){
      // set to new image
      $(".brand-logo img").attr("src","./images/nikelogo-1-removebg-preview.png");
    } else {
      //back to default
      $(".brand-logo img").attr("src","./images/nikelogo-2-removebg-preview.png");
    }
  })
})
    </script>
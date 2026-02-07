//「WE ARE SKILLS」のセクションについて、6つの画像にマウスホバーすると、紙のように動く//
const images = document.querySelectorAll(".skills-list img");

images.forEach(function(img){
  img.addEventListener("mouseenter", function(){
    img.style.transform = "rotate(5deg) translateY(-10px)";
  });

  img.addEventListener("mouseleave", function(){
    img.style.transform = "rotate(0deg) translateY(0)";
  });
});


//背景に、波のようなアニメーションを設置//
let pos = 0;

setInterval(function () {
  pos += 1;

  document.querySelector(".keyvisual").style.backgroundPosition =
    pos + "px 0px";

}, 30);

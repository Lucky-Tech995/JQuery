$(document).ready(function(){
   $("button").click(function(){
      var img = $("<img/>", {
        src:"img/flores.png",
        title:"Lampada Acessa",
        click:function(){alert("Aprecie as flores");}
      });

      var ul = $("<ul/>").append($("<li/>").append("Programador de interface WEB"));

      $("body").append(ul).append(img);
   });
}); 
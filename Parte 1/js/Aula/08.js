$(document).ready(function(){
   $("span").click(function(){
       //alert($("img").attr("src"));
       //$("img").attr("src","img/flores.png");
       //$("img").attr("src","img/canteiro.png").attr("title","Apreciando a paisagem");
       /*$("img").attr({
         src:"img/canteiro.png",
         title:"Apreciando a paisagem"
       });*/
       //$("img").removeAttr("src").removeAttr("title").removeAttr("alt");
       //$("img").addClass("destaque");
       //alert($("img").hasClass("destaque"));
       $("img").ToggleClass("destaque");
   });
});
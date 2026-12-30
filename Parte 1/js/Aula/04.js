$(document).ready(function(){
   //descendente
   $("div span").css("background-color","yellow");
   //filhos do elemento
   $("li > ul").css("color","red");
   //irmãos dos elementos
   //$("#Item1_1 + li").css("color","blue");
   $("#Item1_1 ~ li").css("color","blue");
});
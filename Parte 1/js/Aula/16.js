$(document).ready(function(){
   /*$(":text").keyup(function(e){
       $("#msg").text($(this).val());
   });*/

   function msg(e){
       $("#msg").text($(this).val());
   }

   //$(":text").keyup(msg).focus(msg).blur(msg);

    /*$(":text").bind("keyup", function(e){
       $("#msg").text($(this).val());
   });*/

   //$(":text").bind("keyup focus blur", msg);
   $("fieldset").delegate(":text", "keyup", msg);
   //.undelegate();

   $("button[type='button']").bind("click", function(e, src, width){
      //$("fieldset").prepend("Outro:<input type='text' name='outro' />");
      $("#msg").append($("<img/>").attr("src",src).css("width",width));
   });

   $("button[type='button']").trigger("click", ["img/carro_novo.png","160px"]);

    /*$(":button").bind("click", function(){
        $(":text").unbind("keyup", msg);
        $(":text").val("Texto Incluído via JQuery");
        $(":text").trigger("focus");
    });*/



});
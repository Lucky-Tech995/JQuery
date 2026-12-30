$(document).ready(function(){
   $("button:eq(0)").click(function(){
    $("div").hide(1000); //normal, fast, slow
   });

   $("button:eq(1)").click(function(){
    $("div").show(1000); //normal, fast, slow
   });

   $("button:eq(2)").click(function(){
    $("div").toggle(1000); //normal, fast, slow
   });
});
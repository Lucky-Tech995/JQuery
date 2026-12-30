$(document).ready(function(){

   $(".toggle").change(function(){
      if(this.checked){
         $(":checkbox[name=tecnologia]").attr("checked","checked");
      }else{
         $(":checkbox[name=tecnologia]").removeAttr("checked");
      }
   });

   //SELECIONAR TODOS OS CHECKBOX
   $(".tudo").click(function(){
       $(":checkbox[name=tecnologia]").attr("checked","checked");
       return false;
   });

   //DESELECIONAR TODOS OS CHECKBOX
   $(".nada").click(function(){
       $(":checkbox[name=tecnologia]").removeAttr("checked");
       return false;
   });

});
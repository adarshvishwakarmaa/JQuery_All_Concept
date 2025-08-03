$(document).ready(function() {
    //1. get method used
   var b = $('#gett').html()
   console.log(b);

    var c = $('body').html()
   console.log(c);

   var d = $('#gett p').html()
   console.log(d);

   //2. text method
      var e = $('#gett').text()
   console.log(e);

   //both are used id and class
    var f = $('#gett').attr('class')
   console.log(f);
   
})
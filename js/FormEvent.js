$(document).ready(function(){
    $('#name,#veges,#email').focus(function(){
        $(this).css('background-color','blue')
    })

    $('#name,#veges,#email').blur(function(){
        $(this).css('background-color','')
    })

    $('#veges').change(function(){
        $(this).css('background-color','cyan')
    })
    
    $('#veges').change(function(){
        var b = $(this).val();
        $('#changes').html(b);
    })

    $('#name,#email').select(function(){
        $(this).css('background-color','orange')
    })

    $('#veg').submit(function(){
      alert("Submit Success");
    })
})
$(document).ready(function () { 
    $(window).scroll(function(){
        console.log("You are scroll the windows");
    })

    $('.container').scroll(function(){
        console.log("You are scroll the div");
    })

    $(window).resize(function(){
        console.log("You are Resizing the windows");
    })

 })
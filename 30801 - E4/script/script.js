$(".menu>li").mouseenter(function(){
    $(this).children(".sub-menu").show();
})

$(".menu>li").mouseleave(function(){
    $(this).children(".sub-menu").hide();
})

$(".open-pop").click(function(){
    $(".pop").show();
})

$(".close-pop").click(function(){
    $(".pop").hide();
})
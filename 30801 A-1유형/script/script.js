$(".menu > li").mouseenter(function() {
    $(this).children(".sub-menu").show();
})

$(".menu > li").mouseleave(function() {
    $(this).children(".sub-menu").hide();
})

$(".open-pop").click(function(){
    $(".pop").show();
})

$(".close-pop").click(function(){
    $(".pop").hide();
})

$(".tab2").hide();
$("btn-gallery").click(function(){
    $("tab2").show();
    $("tab1").hide();
})

$("btn-notice").click(function(){
    $("tab1").show();
    $("tab2").hide();
})
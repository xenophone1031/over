$(".menu>li").mouseenter(function(){
    $(this).children(".sub-menu").show();
})

$(".menu>li").mouseleave(function(){
    $(this).children(".sub-menu").hide();
})

let cnt=99;
setInterval(function(){
    if(cnt<2){
        cnt++;
    }
    else{
        cnt=0;
    }
    $(".slide ul li").eq(cnt).fadeIn();
    $(".slide ul li").eq(cnt).siblings().fadeOut();
},3000)

$(".tab2").hide();

$(".btn-gallery").click(function(){
    $(".tab1").hide();
    $(".tab2").show();
})

$(".btn-notice").click(function(){
    $(".tab1").show();
    $(".tab2").hide();
})

$(".open-pop").click(function(){
    $(".pop").show();
})

$(".close-pop").click(function(){
    $(".pop").hide();
})
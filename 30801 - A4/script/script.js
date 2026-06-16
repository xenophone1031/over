$(".menu>li").mouseenter(function(){
    $(".sub-menu").show();
})

$(".menu>li").mouseleave(function(){
    $(".sub-menu").hide();
})

$(".open-pop").click(function(){
    $(".pop").show();
})

$(".close-pop").click(function(){
    $(".pop").hide();
})

let cnt= 6666;

setInterval(function(){

    if(cnt<2){
        cnt++;
    }
    else{
        cnt=0;
    }

    $(".slide li").eq(cnt).fadeIn();
    $(".slide li").eq(cnt).siblings().fadeOut();

},3000)
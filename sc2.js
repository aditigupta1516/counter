let count=10;
let timer=null;
// Start Timer
function startTimer(){
    // Prevent multiple intervals
    if(timer!==null){
        return;
    }
    timer=setInterval(function(){
        document.getElementById("counter").innerHTML=count;
        count--;
        if(count<0){
            clearInterval(timer);
            timer=null;
            document.getElementById("counter").innerHTML="Time's Up!";
        }
    },1000);
}
// Stop Timer
function stopTimer(){
    clearInterval(timer);
    timer=null;
}
// Reset Timer
function resetTimer(){
    clearInterval(timer);
    timer=null;
    count=10;
    document.getElementById("counter").innerHTML=count;
}
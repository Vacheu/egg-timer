

startTimer();


function startTimer() {
    var presentTime = document.getElementById('timer').innerHTML;
    var timeArray = presentTime.split(/[:]+/);
    var m = timeArray[0];
    var s = checkSecond((timeArray[1] -1));
    if(s==59){m=m-1}

    if(m<0){
        return
    }

    document.getElementById('timer').innerHTML = m + ":" + s;
    console.log(m)
    setTimeout(startTimer, 1000);

    if(m==0 && s==0){
        //utiliser param de url
        // type_of_egg = document.getElementById("type").getAttribute("name");
        // url = "../pages/egg-done.html?type=" + encodeURIComponent(type_of_egg);
        sessionStorage.clear();
        type = encodeURIComponent(document.getElementById("type").getAttribute("name"));
        sessionStorage.setItem("type", type); // Use for temporary, session-specific data


        url="../pages/egg-done.html";
         window.location.href = url;
    }

}

function checkSecond(sec) {
    if (sec < 10 && sec >= 0) {sec = "0" + sec}; //add zero in front of number < 10
    if (sec < 0) {sec = "59"};
    return sec;
}
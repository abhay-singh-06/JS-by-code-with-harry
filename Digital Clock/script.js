function showTime() {
  let now = new Date();
  let hours = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();

  //Add Leding Zero

  hours = hours < 10 ? "0" + hours : hours;
  min = min < 10 ? "0" + min : min;
  sec = sec < 10 ? "0" + sec : sec;

  let time = hours + ":" + min + ":" + sec;

  document.getElementById("time").innerText = time;
}

// run every 1 second
setInterval(showTime, 1000);

// initial call

showTime();

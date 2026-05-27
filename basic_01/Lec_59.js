async function carry() {
  let delhiWeather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("27 deg");
    }, 1000);
  });
  let chinaWeather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("21 deg");
    }, 5000);
  });

  //   delhiWeather.then(alert)
  //   chinaWeather.then(alert)
  console.log("Featching delhi weather Please wait....");
  let delhiW = await delhiWeather;
  console.log("Featched delhi weather Please wait...." + delhiW);
  console.log("Featching delhi weather Please wait....");
  let chinaW = await chinaWeather;
  console.log("Featched delhi weather Please wait...." + chinaW);
  return [delhiW, chinaW];
}
console.log("Welcome to weather control room");
carry();

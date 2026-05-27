let user = prompt("enter S,W or G");
let cpuI = Math.floor(Math.random() * 3);
let cpu = ["S", "W", "G"][cupI];

const match = (cpu, user) => {
  if (cpu === user) {
    return "Nobody";
  } else if (cpu === "S" && user === "W") {
    return "cpu";
  } else if (cpu === "S" && user === "G") {
    return "cpu";
  } else if (cpu === "G" && user === "W") {
    return "user";
  } else if (cpu === "W" && user === "S") {
    return "cpu";
  }
};
let result = match(cpu, user);
document.write(
  `CPU:${cpu} <br> User:${user}<br> the winner is :${result.toUpperCase}`,
);

// 1

function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises = [
  delayedPromise("A", 1000),
  delayedPromise("B", 1500),
  delayedPromise("C", 500),
  delayedPromise("D", 2000),
  delayedPromise("E", 1200),
];

Promise.all(promises)
  .then((results) => {
    console.log("Результати всіх промісів:", results);
  })
  .catch((error) => {
    console.log("Помилка:", error);
  });
//2

function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${value} (затримка ${delay}мс)`);
    }, delay);
  });
}

const racePromises = [
  randomDelay("P1"),
  randomDelay("P2"),
  randomDelay("P3"),
  randomDelay("P4"),
  randomDelay("P5"),
];

Promise.race(racePromises).then((result) => {
  console.log("Найшвидший проміс:", result);
});

const birthDate = new Date("2010-01-06");

function updateClock() {
  const now = new Date();

  // Tempo de vida
  const lifeMs = now - birthDate;
  const lifeSeconds = Math.floor(lifeMs / 1000);
  const lifeMinutes = Math.floor(lifeSeconds / 60);
  const lifeHours = Math.floor(lifeMinutes / 60);
  const lifeDays = Math.floor(lifeHours / 24);

  document.getElementById("lifeClock").textContent =
    `Você viveu ${lifeDays} dias, ${lifeHours % 24} horas, ${lifeMinutes % 60} minutos e ${lifeSeconds % 60} segundos.`;

  // Próximo aniversário
  const currentYear = now.getFullYear();
  let nextBirthday = new Date(currentYear, 0, 6); // 6 de janeiro

  if (nextBirthday < now) {
    nextBirthday.setFullYear(currentYear + 1);
  }

  const timeToBirthdayMs = nextBirthday - now;
  const days = Math.floor(timeToBirthdayMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeToBirthdayMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeToBirthdayMs / (1000 * 60)) % 60);
  const seconds = Math.floor((timeToBirthdayMs / 1000) % 60);

  document.getElementById("nextBirthday").textContent =
    `Faltam ${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos para seu próximo aniversário.`;
}

setInterval(updateClock, 1000);

function oldEnough(age) {
  return age > 17 ? "old enough" : "";
}

function underAge(age) {
  return age < 18 ? "under age" : "";
}

function legalSpeed(speed) {
  return speed <= 50 ? "legal speed" : "";
}

function isGoldenYears(age) {
  return age >= 65 ? "golden years" : "";
}

module.exports = {
  oldEnough,
  underAge,
  legalSpeed,
  isGoldenYears
};   


const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "../data/api-usage.json");

const MAX_REQUESTS_PER_DAY = 50;
const MAX_REQUESTS_PER_MINUTE = 5;

function load() {
  if (!fs.existsSync(FILE)) {
    return { day: 0, minute: 0, lastMinute: Date.now(), lastDay: Date.now() };
  }
  return JSON.parse(fs.readFileSync(FILE));
}

function save(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function resetIfNeeded(data) {
  const now = Date.now();

  // reset minute
  if (now - data.lastMinute > 60 * 1000) {
    data.minute = 0;
    data.lastMinute = now;
  }

  // reset day
  if (now - data.lastDay > 24 * 60 * 60 * 1000) {
    data.day = 0;
    data.lastDay = now;
  }

  return data;
}

function canRequest() {
  let data = load();
  data = resetIfNeeded(data);

  if (data.day >= MAX_REQUESTS_PER_DAY) {
    return { ok: false, reason: "DAY_LIMIT" };
  }

  if (data.minute >= MAX_REQUESTS_PER_MINUTE) {
    return { ok: false, reason: "MINUTE_LIMIT" };
  }

  return { ok: true };
}

function registerRequest() {
  let data = load();
  data = resetIfNeeded(data);

  data.day++;
  data.minute++;

  save(data);
}

module.exports = {
  canRequest,
  registerRequest
};

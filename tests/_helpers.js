const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..");
const latest = (prefix, ext = "js") => {
  const file = path.join(dir, prefix + "." + ext);
  if (!fs.existsSync(file)) throw new Error("Datei fehlt: " + file);
  return file;
};
module.exports = { dir, latest };

const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..");
const latest = (prefix, ext = "js") => path.join(dir, fs.readdirSync(dir).filter((f) => new RegExp("^" + prefix + "_v\\d+\\." + ext + "$").test(f)).sort((a, b) => parseInt(a.match(/v(\d+)/)[1]) - parseInt(b.match(/v(\d+)/)[1])).pop());
module.exports = { dir, latest };

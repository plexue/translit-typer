for (const id in SCHEMES)
  keysOf[id] = Object.keys(SCHEMES[id].map).sort((a,b) => b.length - a.length);


function flip(list, i) {
  let j = list.indexOf(i);
  if (j < 0) list.push(i);
  else list.splice(j, 1);
}

export { flip };

const box = document.getElementById("box");

const moveBox = _.debounce((event) => {
  box.style.left = event.pageX + "px";
  box.style.top = event.pageY + "px";
}, 100); // функція виконується раз на 100мс

document.addEventListener("mousemove", moveBox);

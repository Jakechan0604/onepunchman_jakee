window.addEventListener("DOMContentLoaded", () => {
  let slider_images = document.querySelectorAll(".main-contents");
  let slider_index = 0;
  const prev_btn = document.getElementById("prev-btn");
  const next_btn = document.getElementById("next-btn");

  if (slider_images.length > 0) {
    slider_images[slider_index].classList.add("activated");
  }

  function showSlides(index) {

    if (index >= slider_images.length) {
      slider_index = 0;
    } else if (index < 0) {
      slider_index = slider_images.length - 1
    }
    
    slider_images.forEach(image_sliders => {
      image_sliders.classList.remove("activated");
    });

    slider_images[slider_index].classList.add("activated");
  }

  next_btn.addEventListener("click", () => {
    slider_index++;
    showSlides(slider_index);
  })

  prev_btn.addEventListener("click", () => {
    slider_index--;
    showSlides(slider_index);
  })

});

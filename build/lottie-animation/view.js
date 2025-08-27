/******/ (() => { // webpackBootstrap
/*!**************************************!*\
  !*** ./src/lottie-animation/view.js ***!
  \**************************************/
// A simple way to load the Lottie-web library from a CDN
const lottieScript = document.createElement('script');
lottieScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.10.2/lottie.min.js';
document.head.appendChild(lottieScript);
lottieScript.onload = () => {
  // Find all instances of our Lottie block
  const lottieBlocks = document.querySelectorAll('.wp-block-create-block-lottie-animation');
  lottieBlocks.forEach(block => {
    const lottieJsonUrl = block.dataset.lottieUrl;
    const loop = block.dataset.lottieLoop === 'true';
    const playOnHover = block.dataset.lottiePlayOnHover === 'true';
    if (!lottieJsonUrl) {
      return;
    }

    // Create a unique container for the animation
    const container = document.createElement('div');
    container.className = 'lottie-block-container';
    block.appendChild(container);
    const animationOptions = {
      container: container,
      renderer: 'svg',
      loop: loop,
      autoplay: !playOnHover,
      path: lottieJsonUrl
    };
    const lottieInstance = lottie.loadAnimation(animationOptions);
    if (playOnHover) {
      lottieInstance.stop();
      block.addEventListener('mouseenter', () => {
        lottieInstance.play();
      });
      block.addEventListener('mouseleave', () => {
        lottieInstance.stop();
      });
    }
  });
};
/******/ })()
;
//# sourceMappingURL=view.js.map
##OrbitJS 1.0
OrbitJS is a professional, high-performance, and zero-dependency JavaScript sliding engine. Designed for seamless web experiences, it focuses on physical motion, fluid transitions, and a "stay-in-orbit" infinite loop mechanism.Developed at Jclicks Tech School, OrbitJS provides a premium feel with hardware-accelerated transforms, making it the perfect choice for modern, lightweight web applications.

##Quick Start
Include OrbitJS via CDN: `<script src="https://cdn.jsdelivr.net/gh/Myxo-victor/Orbitjs@latest/orbit.js"></script>`

Define your slider container and children elements in HTML or via venjs.Initialize the engine with sidon.slides({...}).Core Features in 1.0Seamless Infinite Loop: Uses an advanced cloning mechanism to ensure the transition from the last slide back to the first is completely invisible.Physical Sliding: Moves content using CSS translateX for a fluid, high-performance feel instead of simple opacity fades.Touch & Swipe Support: Native mobile support with smooth gesture detection and momentum.Smart Interaction: Automatically pauses the auto-play timer when a user hovers or touches the slider.Auto-generated Navigation: Interactive progress dots are created and managed automatically.Performance Optimized: Utilizes IntersectionObserver to ensure the engine only runs when the component is visible on the screen.Zero Dependencies: 100% Vanilla JavaScript. No jQuery or external libraries required.

##Example UsageStandard HTML

<div class="slider-wrapper" style="height: 500px;">
  <div id="img1" class="card-slide">
    <img src="images/ceo.png" class="slide-image">
    <p>Nwala Justice C. - CEO</p>
  </div>
  <div id="img2" class="card-slide">
    <img src="images/myxo.png" class="slide-image">
    <p>Myxo Victor - Developer</p>
  </div>
</div>

<script>
  sidon.slides({
    IDs: ['img1', 'img2'],
    interval: 5000,
    dots: true
  });
</script>

##Integration with VenJS 

OrbitJS is built to complement the VenJS component workflow:// Build UI with venjs
const sliderUI = venjs.div({ class: 'image-slide' }, [
  venjs.div({ class: 'card-slide', id: 'img1' }, [
    venjs.img({ class: 'slidee-image', src: 'images/ceo.png' }),
    venjs.p({ class: 'name' }, 'Nwala Justice C. - CEO & Educational Content Analyst')
  ]),
  venjs.div({ class: 'card-slide', id: 'img2' }, [
    venjs.img({ class: 'slidee-image', src: 'images/myxo.png' }),
    venjs.p({ class: 'name' }, 'Myxo Victor - Software Developer')
  ]),
  venjs.div({ class: 'card-slide', id: 'img3' }, [
    venjs.img({ class: 'slidee-image', src: 'images/edu.png' }),
    venjs.p({ class: 'name' }, 'Miracle Paul - Computer scientist')
  ])
]);

venjs.ven(document.getElementById('app'), sliderUi)

// Start the Orbit engine
sidon.slides({
  IDs: ['img1', 'img2', 'img3'],
  interval: 4000
});

##Project Structure orbit.js: 

Core sliding engine logic.demo/: Implementation examples and starter
templates.docs/: Detailed API documentation and styling
guides.assets/: Default styling for navigation dots and tracks.Configuration
Options| Option | Type | Default | Description || IDs | Array | [] | Required. Array of element IDs to be included in the orbit. || interval | Number | 4000 | Time in milliseconds between automatic slides. || dots | Boolean | true | Auto-generate interactive navigation progress dots. || pauseOnHover | Boolean | true | Pauses the rotation when the user interacts with the slider. |Recommended CSSTo ensure the best visual performance, apply these styles to your project:.slider-wrapper {
  width: 100%;
  height: 60vh;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

Repository & CDNGitHub Repo: https://github.com/Myxo-victor/Orbitjs/jsDelivr CDN: https://cdn.jsdelivr.net/gh/Myxo-victor/Orbitjs@latest/orbit.jsLicenseMIT LicenseCopyright (c) 2026 Aximon | Created by Myxo Victor

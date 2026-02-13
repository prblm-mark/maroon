// use a script tag or an external JS file
document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText)

  let slides = gsap.utils.toArray(".slide")

  gsap.to(slides, {
    xPercent: -100 * (slides.length - 1),
    ease: "none",
    scrollTrigger: {
      trigger: ".slides-container",
      pin: true,
      scrub: 1,
      snap: 1 / (slides.length - 1),
      end: () => "+=" + document.querySelector('.slides-container').offsetWidth
    }
  })


  const rows = gsap.utils.toArray("svg .row"); // array of all groups
  const SLOT = 240; // height of one slot
  const maskRect = document.querySelector("#mask-rect");

// Initial positioning
  rows.forEach((row, i) => gsap.set(row, {y: i * SLOT}));
  gsap.set(maskRect, {attr: {y: SLOT, height: 0}});


  const tl = gsap.timeline({
    repeat: 0,
    defaults: {ease: "power2.inOut"}
  });

  rows.forEach((row, index) => {
    const fill = row.querySelector(".fill-layer");
    const stroke = row.querySelector(".stroke-layer");
    tl.set(fill, {attr: {mask: "url(#fill-mask)"}});

    // 1️⃣ Animate first row: move 2 slots up
    tl.to(row, {duration: 0.6, y: `-=${SLOT * 2}`, ease: "back.out(1.2)"});

    // 2️⃣ Animate remaining rows: move 1 slot up
    rows.forEach((row, i) => {
      if (i !== index) {
        tl.to(row, {duration: 0.5, y: `-=${SLOT}`, ease: "back.out(1.1)"}, "<-.02"); // "<" to sync with first row
      }
    });

    // 3️⃣ Animate mask to reveal fill
    // tl.set(row.querySelectorAll(".fill-layer"), { attr: { mask: "url(#fill-mask)" } });

    tl.to(maskRect, {duration: 1.5, attr: {y: 0, height: SLOT}}, "<-0.1");
    const rowY = () => gsap.getProperty(row, "y");

    tl.to({}, {duration: 1});

    // 4️⃣ Remove stroke & recolor fill
    tl.to(stroke, {duration: 0.5, strokeWidth: 0}, "-=0.5");
    tl.to(fill, {duration: 0.5, fill: "var(--color-primary)"}, "<");

    // 5️⃣ Remove mask from the fill after animation so next row can use it
    tl.set(fill, {attr: {mask: null}});

    // 5️⃣ Reset mask for next iteration
    tl.set(maskRect, {attr: {y: SLOT, height: 0}});

    tl.to({}, {duration: 10000});
  });

});


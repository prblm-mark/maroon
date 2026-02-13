// disable browser auto-scroll
// if ("scrollRestoration" in history) history.scrollRestoration = "manual";
document.addEventListener("DOMContentLoaded", (event) => {
  let loaderTL;
  // Create the Intro Timeline
  const introTL = gsap.timeline({
    repeat: 0,
    defaults: {ease: "power2.inOut"},
    paused: true
  });
  const cursorTL = gsap.timeline({repeat: -1, paused: true});

//   const scrubber = document.getElementById("scrubber");
//
//   scrubber.addEventListener("input", () => {
//     introTL.pause();
//     introTL.progress(scrubber.value / 100);
//   });
//
// // Keep slider in sync while playing
//   introTL.eventCallback("onUpdate", () => {
//     scrubber.value = introTL.progress() * 100;
//   });

// 1. Generate the grid FIRST
  createLoaderGrid();

// 2. Create GSAP timelines AFTER cells exist
  createLoaderTimeline();

  function createLoaderGrid() {
    const grid = document.querySelector("#loader .grid");

    const COLS = 12;
    const ROWS = 8;

    grid.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${ROWS}, 1fr)`;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < COLS * ROWS; i++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      fragment.appendChild(cell);
    }

    grid.appendChild(fragment);
  }


  function createLoaderTimeline() {
    loaderTL = gsap.timeline({
      paused: true,
    });

    // // HERO initial state
    gsap.set("#intro-svg .row", {
      x: 200,
      opacity: 0
    });

    gsap.set("#we-svg tspan", {y: 100,})

    loaderTL
      .set(".scramble", {opacity: 0, x: 100})
      .set("#intro-svg .row", {
        x: 100, opacity: 0
      })
      .to({}, {duration: 1})
      .to(".cell", {
        autoAlpha: 0,
        duration: 0.25,
        ease: "power3.out",
        stagger: {amount: 0.3, from: "random"}
      })
      .to("#loader", {
        autoAlpha: 0,
        duration: 0.1
      }, "-=0.15")
      // NOW fade in text
      .call(() => cursorTL.play())
      .from(".cursor", {
        scale: 3,
        duration: 0.4,
        ease: "power3.out",
      }, "<")
      .to(".scramble", {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrambleText: {
          text: 'WE ARE',
          chars: 'X0',
          speed: 0.5,
        },
      }, "-=0.2")
      .to("#intro-svg .row", {
        x: 0,
        opacity: 0.5,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2
      }, "-=0.8")
      .to("#intro-svg .row:first-child", {
        opacity: 0.8,
      }, "-=0.9")
      .call(() => introTL.play(), null, "<+0.3")
      .call(() => {
        document.getElementById("loader").remove();
      });

  }


  window.scrollTo(0, 0);

  // Register all GSAP plugins
  gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText, ScrollSmoother)

  // Check custom fonts have loaded
  document.fonts.ready.then(() => {

    //gsap.delayedCall(2, () => loaderTL.play());
    loaderTL.play();

    // Get relative values for use in GSAP
    const vw = (value) => window.innerWidth * (value / 100);
    const vh = (value) => window.innerHeight * (value / 100);

    // Init Smooth scrolling on main container
    ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      effects: true,
      smooth: 2,
      smoothTouch: 0.1,
    })
    // Ensure scroll at start
    ScrollSmoother.get().scrollTop(0);


    // -----------------------------------------
    // SET UP FOR INTRO ANIMATION
    // -----------------------------------------

    // Hide HTML overflow
    gsap.set('html', {overflow: 'hidden'})

    // Set the row height
    const ROW_HEIGHT = 200;
    const INITIAL_ROW_HEIGHT = 170;

    // Get all svg text rows
    const rows = gsap.utils.toArray("#intro-svg .row");

    // Dynamically create a unique mask for each text row
    rows.forEach((row, index) => {

      // Set initial row position
      // This should be below the scramble text
      gsap.set(row, {y: (index * INITIAL_ROW_HEIGHT) + (INITIAL_ROW_HEIGHT * 2)})
      gsap.set(row, {opacity: 0})

      // Create masks
      const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      const mask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");

      mask.setAttribute("id", `mask-${index}`);
      mask.setAttribute("class", `fill-mask`);
      mask.setAttribute("maskUnits", "userSpaceOnUse");
      mask.setAttribute("maskContentUnits", "userSpaceOnUse");

      rect.setAttribute("x", "0");
      rect.setAttribute("y", ROW_HEIGHT);
      rect.setAttribute("width", "1000");
      rect.setAttribute("height", "0");
      rect.setAttribute("fill", "white");

      mask.appendChild(rect);
      defs.appendChild(mask);

      // Top Layer Mask
      const topMask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
      const topRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");

      topMask.setAttribute("id", `top-mask-${index}`);
      topMask.setAttribute("class", `top-mask`);
      topMask.setAttribute("maskUnits", "userSpaceOnUse");
      topMask.setAttribute("maskContentUnits", "userSpaceOnUse");

      topRect.setAttribute("x", "0");
      topRect.setAttribute("y", "0");
      topRect.setAttribute("width", "1000");
      topRect.setAttribute("height", ROW_HEIGHT);
      topRect.setAttribute("fill", "white");

      topMask.appendChild(topRect);
      defs.appendChild(topMask);

      // attach <defs> into the row
      row.prepend(defs);

      // Assign mask to fill layer
      const fill = row.querySelector(".fill-layer");
      const top = row.querySelector(".top-layer");

      fill.setAttribute("mask", `url(#mask-${index})`);
      top.setAttribute("mask", `url(#top-mask-${index})`);

    })
    // ENDS


    // -----------------------------------------
    // CURSOR ANIMATION
    // -----------------------------------------


    cursorTL
      .to(".cursor", {
        opacity: 0,
        duration: 0.4,
        ease: "none",
        delay: 0.2
      })
      .to(".cursor", {
        opacity: 1,
        duration: 0.4,
        ease: "none",
        delay: 0.2
      });

    // ENDS


    // -----------------------------------------
    // HELPERS FOR INTRO ANIMATION
    // -----------------------------------------

    function getRowOpacity(activeIndex, rowIndex) {
      const distance = rowIndex - activeIndex;

      // Active row
      if (distance === 0) return 1;

      // Rows BELOW (before they move up)
      if (distance === 1) return 0.8;
      if (distance === 2) return 0.5;
      if (distance === 3) return 0.2;

      // Rows ABOVE (after they have moved up)
      if (distance === -1) return 0.6;
      if (distance === -2) return 0.4;
      if (distance === -3) return 0.2;

      // Anything further away
      return 0.4;
    }

    // -----------------------------------------
    // INTRO ANIMATION STARTS
    // -----------------------------------------


    introTL.timeScale(1.8);

    // Scramble text nouns
    const introNouns = ['Builders', 'Creators', 'Makers', 'Talkers', 'Solvers']

    // Main loop for vertical animation
    rows.forEach((row, index) => {
      const fill = row.querySelector(".fill-layer");
      const stroke = row.querySelector(".stroke-layer");
      const top = row.querySelector(".top-layer");
      const maskRect = row.querySelector(".fill-mask rect");
      const maskRectTop = row.querySelector(".top-mask rect");


      // Set each mask to below the text row (ROW_HEIGHT)
      introTL.set(maskRect, {attr: {y: ROW_HEIGHT, height: 0}});

      // Animate first row: move up ROW_HEIGHT * 2
      // This is needed to jump above the scramble text
      introTL.to(row, {opacity: 1, duration: 0.3, y: `-=${INITIAL_ROW_HEIGHT * 2}`, ease: "back.out(1.8)"}, "+=0.1");


      // if (index === index + 1) {
      //   introTL.to(row, {duration: 0.2, opacity: 1})
      // }

      // Animate remaining rows: move up by ROW_HEIGHT (so they sit below scramble text)
      rows.forEach((otherRow, i) => {
        if (i !== index) {
          introTL.to(otherRow, {duration: 0.2, y: `-=${INITIAL_ROW_HEIGHT}`, ease: "back.out(1.2)"}, "<-.01");
        }
        // if (i > index) {
        introTL.to(
          otherRow,
          {
            duration: 0.2,
            opacity: getRowOpacity(index, i),
          },
          "<"
        )
        // }
      });

      // Reveal the fill layer
      introTL.to(maskRect, {duration: 0.8, attr: {y: 0, height: ROW_HEIGHT}}, "<-0.2");

      // Hide the top layer
      introTL.to(maskRectTop, {duration: 0.8, attr: {height: 0}}, "<");

      // Scramble text animation starts here
      // Use call so doesn't init on lad
      introTL.call(() => {
        gsap.to(".scramble", {
          duration: 0.6,
          scrambleText: {
            text: introNouns[index],
            //chars: introNouns[index],
            //chars: '.',
            chars: 'X%0*',
            speed: 0.2,
          },
        });
      }, null, "-=0.5");

      // Recolor stroke & fill layers
      introTL.to(stroke, {duration: 0.4, stroke: "var(--color-primary)"}, "-=0.6");
      introTL.to(fill, {duration: 0.4, fill: "var(--color-primary)"}, "<");

      // Pause to allow reading time
      introTL.to({}, {duration: 0.4});


      // Remove mask from the fill - this would hide the text when above
      //introTL.set(fill, {attr: {mask: null}});

      // Reset mask for next iteration
      //introTL.set(maskRect, {attr: {y: ROW_HEIGHT, height: 0}});

      // Reset the mask height so it can be used again
      introTL.set(maskRectTop, {attr: {y: ROW_HEIGHT}}, "<");

      // Recolor the top layer stroke
      introTL.set(top, {stroke: "var(--color-primary)"});

      // Reveal the top layer
      introTL.to(maskRectTop, {duration: 0.4, attr: {y: 0, height: 200}}, "-=0.1");

      // Reduce the opacity to set text back when not in focus
      //introTL.to(row, {opacity: "-=0.4"}, "-=0.3");

      introTL.to(row, {opacity: 0.8, duration: 0.4}, "-=0.1");
      introTL.to(
        row,
        {
          duration: 0.2,
          opacity: getRowOpacity(index + 1, index),
        },
        "-=0.1"
      )

      // If pause needed
      //introTL.to({}, {duration: 0});
    });

    // -----------------------------------------
    // INTRO COMPLETE ANIMATION
    // -----------------------------------------


    // When the introTL has looped over all text we need to bridge to work section
    introTL.eventCallback("onComplete", () => {

      // Create timeline
      const closingIntroTL = gsap.timeline({});

      // Hide all intro text
      closingIntroTL.to("#intro-svg g", {
        x: 'random(-700, 700, 5)',
        opacity: 0,
        duration: 0.4,
        stagger: {
          //duration: '0.1',
          ease: 'back.out(1.8)'
        }
      })
        .to('#we-svg', {opacity: 1, position: 'relative'}
        )
        .to('.scramble', {
          duration: 0.6,
          // webkitTextStrokeWidth: "2px",
          // webkitTextStrokeColor: "var(--color-primary)",
          // color: "var(--color-black)",
          scrambleText: {
            text: 'Maroon',
            chars: 'XO',
            speed: 0.3,
            revealDelay: 0.2
          }
        }, "<-0.2")
        .to("#we-svg tspan", {
          position: 'relative',
          y: 0,
          stagger: 0.1,
          duration: 1
        })
        .to('.intro', {
          duration: 0.5,
          paddingBottom: '8.33vw',
          alignItems: 'flex-end',
          ease: "power2.out"
        }, "<")

      // .to('.scramble-container', {
      //   duration: 0,
      //   position: 'absolute',
      // }, "<")
      // // Scramble text to lead into work section
      // .to('.scramble', {
      //   duration: 0.6,
      //   webkitTextStrokeWidth: "2px",
      //   webkitTextStrokeColor: "var(--color-cream)",
      //   scrambleText: {
      //     text: 'We are Maroon',
      //     chars: 'XO',
      //     speed: 0.3,
      //     revealDelay: 0.2
      //   }
      // }, "<-0.2")
      // .call(() => cursorTl.pause(0))
      // .to('.scramble', {
      //   duration: 0.6,
      //   color: 'transparent',
      // }, "-=0.2")
      // .to('.scramble-container', {
      //   duration: 0.6,
      //   bottom: '5vw',
      //   ease: 'back.out(1.2)'
      // }, 0.2)
      //
      // .to(".cursor", {
      //   duration: 0.5,
      //   maxWidth: '3px',
      //   ease: 'sine.inOut'
      // }, "<")
      // .to(".cursor", {
      //   duration: 0.1,
      //   opacity: 0,
      //   ease: 'sine.inOut'
      // }, "-=0.1")


    });
  })

});


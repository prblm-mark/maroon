import brandTimeline from './brand.js';
import {getWorkRevealTween} from "./intro.js";

document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText)

  // Check custom fonts have loaded
  document.fonts.ready.then(() => {

    // Horizontal scroll animation
    const container = document.querySelector(".slides-container");
    const work = document.querySelector(".work");
    const masked = document.querySelector(".work .masked");
    const clip = document.querySelector("#work-mask");

    // GSAP set initial states

    // Force clipping mask y axis [This is due to the clipping mask being misaligned in svg]
    gsap.set(clip, {y: '6vw'})

    // Add y offset to brand intro, so it slide up
    gsap.set('.brand-intro', {y: 100})

    // Main Horizontal scroll fnc
    function initHorizontalScroll() {

      // Main scrollTrigger for horizontal scroll [slides container]
      let started = false;
      let startScrollY = null;


      const horizontalScroll = gsap.to(container, {
        x: () => -(container.scrollWidth - window.innerWidth), // We need to minus the first slide from the container width
        ease: "none",
        scrollTrigger: {
          id: "horizontalScroll",
          trigger: ".slides-container",
          pin: true,
          scrub: 1,
          end: () => "+=" + (container.scrollWidth - window.innerWidth),
          invalidateOnRefresh: true,
          onEnter: () => {
            // Record scroll position when trigger becomes active
            startScrollY = window.scrollY;
            started = false;
          },

          onUpdate: () => {
            if (started || startScrollY === null) return;

            const delta = Math.abs(window.scrollY - startScrollY);

            if (delta >= 10) {
              started = true;
              console.log('scrolling')
              getWorkRevealTween()?.pause();
              gsap.to('.work', {x: 0, ease: 'sine.inOut', duration: 1})
            }
          },

          onLeave: () => {
            startScrollY = null;
            started = false;
          }
        }
      });

      // Freeze the element being masked when the .work slide hits left of viewport
      const maskedTween = gsap.fromTo(masked,
        {x: 0},
        {
          x: () => work.scrollWidth,
          immediateRender: false,
          overwrite: true,
          ease: "none",
          scrollTrigger: {
            id: "maskedFreeze",
            containerAnimation: horizontalScroll,
            trigger: ".work",
            start: "left left",
            end: "right left",
            scrub: true,
            invalidateOnRefresh: true
          }
        }
      );

      // Scale up the clipping mask at end of the animation to reveal more of masked element
      gsap.to(clip, {
        scale: 3,
        x: () => -window.innerWidth,
        ease: "none",
        scrollTrigger: {
          trigger: ".work",
          containerAnimation: horizontalScroll,
          start: () => "left+=" + (work.offsetWidth * 0.4) + " left", // Start the scale up .75 screen width before brand enters
          end: () => horizontalScroll.scrollTrigger.end, // ends exactly when main scroll ends
          scrub: true,
        }
      });

      // Fade out the masked element as clipping mask scales
      gsap.to('.masked-video', {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".work",
          containerAnimation: horizontalScroll,
          start: () => "left+=" + (work.offsetWidth * 0.5) + " left",
          end: "+=30%",
          scrub: true,
        }
      });

      // Fade in Brand Intro
      gsap.to('.brand-intro', {
        y: -100,
        opacity: 1,
        visibility: 'Visible',
        ease: "none",
        scrollTrigger: {
          trigger: ".work",
          containerAnimation: horizontalScroll,
          start: () => "left+=" + (work.offsetWidth * 0.55) + " left",
          end: "+=30%",
          scrub: 0.5,
        }
      });

      // Trigger Brand Intro Timeline and reset for when entering back
      ScrollTrigger.create({
        containerAnimation: horizontalScroll,
        trigger: ".work",
        start: () => "left+=" + (work.offsetWidth * 0.6) + " left",
        end: () => "left+=" + (work.offsetWidth * 0.65) + " left",
        onUpdate: self => {
          if (self.progress > 0 && !brandTimeline.played) {
            brandTimeline.play();
            brandTimeline.played = true;
          }
          if (self.progress <= 0 && brandTimeline.played) {
            brandTimeline.reverse();
            brandTimeline.played = false;
          }
        },
        invalidateOnRefresh: true
      });


      // ScrollTrigger that toggles body class
      // This is needed to manage screen resizing, so we can handle position of mask
      ScrollTrigger.create({
        trigger: '.work',
        containerAnimation: horizontalScroll,
        start: "left left",
        end: "right left",
        toggleClass: {targets: "body", className: "h-scroll-mask"}
      });

      // expose the tween so resize handler can access it
      return {horizontalScroll, maskedTween};

    }

    // init and capture refs
    const refs = initHorizontalScroll();
    const maskedTween = refs.maskedTween;

    window.addEventListener("resize", () => {
      // If body currently has the mask class active, we want to reset masked.x to 0
      if (document.body.classList.contains("h-scroll-mask") && maskedTween && maskedTween.scrollTrigger) {

        // Disable the scrollTrigger to prevent GSAP from recalculating/applying on refresh
        maskedTween.scrollTrigger.disable();

        // Set the element instantly to the desired state (GSAP set so GSAP's cache agrees)
        gsap.set(masked, {x: 0});

        // Refresh ScrollTrigger so layout/measurements update
        ScrollTrigger.refresh();

        // Re-enable the scrollTrigger so it resumes working normally
        maskedTween.scrollTrigger.enable();

        // optional: ensure the tween recalculates its internal values for the new layout
        //maskedTween.scrollTrigger.invalidate();
        maskedTween.scrollTrigger.refresh();
      } else {
        // normal behaviour if class not present
        ScrollTrigger.refresh();
      }
    });

  })

})


import {animateMarker} from "./intro.js";

document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText, ScrollSmoother)

  // Check custom fonts have loaded
  document.fonts.ready.then(() => {

    // // Get relative values for use in GSAP
    // const vw = (value) => window.innerWidth * (value / 100);
    // const vh = (value) => window.innerHeight * (value / 100);
    //
    // // Init Smooth scrolling on main container
    // ScrollSmoother.create({
    //   wrapper: '#smooth-wrapper',
    //   content: '#smooth-content',
    //   effects: true,
    //   smooth: 2,
    //   smoothTouch: 0.1,
    // });
    // ScrollSmoother.get().scrollTop(0);


    // -----------------------------------------
    // CASE STUDIES TIMELINE
    // -----------------------------------------

    // Get all case studies characters
    const csChars = gsap.utils.toArray('.case-studies-svg .char');

    // Split text for marker text
    const csMarkerSplit = new SplitText('.case-studies-marker span', {type: "chars"});

    const csMarkerPath = document.querySelector(".case-studies-marker svg path");
    const csMarkerLength = csMarkerPath.getTotalLength();

    // Initial state
    gsap.set(csMarkerPath, {
      strokeDasharray: csMarkerLength + 2,
      strokeDashoffset: csMarkerLength + 2
    });

    // Set transform origin
    gsap.set(csChars, {
      transformOrigin: '50% 50%',
    });

    // Case Studies Timeline
    const csTL = gsap.timeline({
      scrollTrigger: {
        id: 'CaseStudiesTL',
        trigger: '.case-studies-anim > div',
        start: "center center",
        end: "+=150%",
        scrub: 1,
        pin: '.case-studies-anim div',
      }
    });

    // Stagger in chars from random pos/size
    csTL.from(csChars, {
      y: () => gsap.utils.random(-150, 150),
      rotate: () => gsap.utils.random(-30, 30),
      scale: () => gsap.utils.random(0.1, 0.4),
      ease: "back.out",
      autoAlpha: 0,
      stagger: {
        each: 0.03,
        from: "random",
      }
    })
    // Stagger in fill for 'studies' chars
    csTL.to('.studies-char text', {
      fill: "var(--color-cream)",
      ease: 'power2.out',
      stagger: {
        each: 0.025,
        from: 'random'
      }
    }, '<+0.1')
    csTL.add(animateMarker(csMarkerSplit.chars), "<")
    csTL.to(csMarkerPath, {
      strokeDashoffset: 0,
      duration: 0.6,
      ease: "power2.out"
    }, "<+0.2");
    // Fake tween to extend scrub/tl duration
    csTL.to({}, {duration: 1.5})


    // -----------------------------------------
    // MOUSEOVER BEHAVIOUR FOR CHARS
    // -----------------------------------------

    // csChars.forEach(char => {
    //
    //   char.addEventListener('mouseenter', () => {
    //
    //     gsap.timeline({overwrite: 'auto'})
    //       .to(char, {
    //         y: gsap.utils.random(-20, 20),
    //         rotate: gsap.utils.random(-30, 30),
    //         scale: gsap.utils.random(0.8, 1.3),
    //         duration: 0.25,
    //         ease: 'power3.out'
    //       })
    //       .to(char, {
    //         y: 0,
    //         rotate: 0,
    //         scale: 1,
    //         duration: 0.5,
    //         ease: 'elastic.out(1, 0.5)'
    //       });
    //
    //   });
    //
    // });


    // -----------------------------------------
    // POSTS SCROLL BEHAVIOUR
    // -----------------------------------------

    const posts = gsap.utils.toArray('.case-studies-post');


    posts.forEach((post, i) => {

      // Max rotation
      const maxRotation = 6;

      // Create base rotation for initial rotation
      const baseRotation = gsap.utils.random(-maxRotation, maxRotation);

      // Give each element a random direction: either +1 or -1
      const direction = gsap.utils.random([1, -1]);

      // Set scroll rotation to initial rotation so no jank
      let rotation = baseRotation;

      // Apply initial rotation immediately
      gsap.set(post, {
        rotate: baseRotation
      })

      // Scroll Trigger
      // Handles rotation mapped to velocity
      ScrollTrigger.create({
        trigger: post,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const velocity = self.getVelocity();

          // Apply scroll-driven rotation * direction
          rotation += (velocity / 2) * 0.001 * direction;

          // Damping
          rotation += (baseRotation - rotation) * 0.1;

          // Clamp
          rotation = gsap.utils.clamp(baseRotation - maxRotation, baseRotation + maxRotation, rotation);

          // Reset Rotate
          const setRotate = gsap.quickSetter(post, "rotate", "deg");
          setRotate(rotation);

        }
      });


      /* -----------------------------
         Posts Scrolling Behaviour
      ----------------------------- */

      let pauseStrength = 0;
      const parallaxAmount = gsap.utils.random(-50, -100);
      const parallaxAmountPos = gsap.utils.random(100, 200);

      gsap.to(post, {
        yPercent: parallaxAmount,
        ease: "none",
        modifiers: {
          //yPercent: (value) => value * (1 - pauseStrength)
          //yPercent: (value) => value * (1 - Math.pow(pauseStrength, 3))
          yPercent: (value) => value * gsap.utils.clamp(0.05, 1, 1 - pauseStrength)
        },
        scrollTrigger: {
          trigger: '.case-studies-posts',
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // Slow scroll for posts when centered
      // Only works if scrolling slowly
      ScrollTrigger.create({
        trigger: post,
        start: "top 80%",
        end: "center 30%",
        scrub: true,
        onUpdate(self) {
          pauseStrength = self.progress; // 0 → 1 → 0
        }
      });

      gsap.to(post, {
        yPercent: 50,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: post,
          start: "top bottom",
          endTrigger: '.case-studies-posts',
          end: "bottom 0",
          scrub: true
        }
      });

    })

  })

});


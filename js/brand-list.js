import {animateMarker} from "./intro.js";

document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText, ScrollSmoother, MotionPathPlugin)

  document.fonts.ready.then(() => {

    // -----------------------------------------
    // BRAND FOCUS
    // -----------------------------------------

    // Prep TL
    const brands = gsap.utils.toArray('.brand-list > div');
    const vw = (value) => window.innerWidth * (value / 100);
    const vh = (value) => window.innerHeight * (value / 100);


    // Pin the brand focus container
    // Whilst the brand list scrolls past
    gsap.to('.brand-focus-wrapper', {
        ease: "none",
        scrollTrigger: {
          trigger: '.brand-list',
          start: 'top top',
          end: "bottom center",
          toggleActions: 'restart complete pause reverse',
          pin: '.brand-focus-wrapper'
        }
      }
    );

    gsap.timeline({
      scrollTrigger: {
        // markers: {
        //     indent: 50,
        //     startColor: "yellow",
        //     endColor: "yellow"
        //   },
        trigger: '.brand-list',
        start: 'bottom center',
        end: 'bottom 20%',
        scrub: true
      }
    })
      .to('.brand-intro', {opacity: 0})
      .to('.brand-intro', {display: 'none'})



    // -----------------------------------------
    // BIRDS TIMELINE
    // -----------------------------------------

    const birdsTL = gsap.timeline({
      scrollTrigger: {
        id: 'Birds TL',
        // markers: {
        //   indent: 50,
        //   startColor: "yellow",
        //   endColor: "yellow"
        // },
        trigger: '.birdsTL-trigger',
        start: "top 95%",
        endTrigger: ".brand-list",
        end: "bottom 55%",
        scrub: 1,
      }
    })

    // Highlight brand text
    birdsTL.to('.birdsTL-trigger span', {
      color: "var(--color-cream)",
      duration: 0.5,
      scale: 1.2
    })

    // Fade In Birds before movement
    birdsTL.fromTo(".brand-birds img", {opacity: 0}, {opacity: 1, duration: 0.2}, 0)

    // Birds Fly
    birdsTL.to(".brand-birds img", {
      motionPath: function (i, el) {
        return {
          path: [
            {x: 0, y: 0}, // start
            {x: -vw(gsap.utils.random(10, 20)), y: gsap.utils.random(0, -300)}, // arc peak
            {x: -vw(gsap.utils.random(40, 80)), y: gsap.utils.random(100, 200)}  // final exit
          ],
          curviness: 2,
          autoRotate: false
        };
      },
      duration: 2.3,
      ease: "power1.out",
      stagger: 0.21
    }, "<")

    // Birds wobble while flying
    birdsTL.to(".brand-birds img", {
      keyframes: {
        rotation: [-10, 12, -6, 14, -3],
        ease: "none",
        repeat: -1,
        yoyo: true,
        duration: 1
      },
      stagger: 0.2
    }, "<");


    // -----------------------------------------
    // PRYDZ TIMELINE
    // -----------------------------------------

    const prydzTL = gsap.timeline({
      id: 'Prydz TL',
      scrollTrigger: {
        // markers: {
        //   indent: 0,
        //   startColor: "cyan",
        //   endColor: "cyan"
        // },
        trigger: '.prydzTL-trigger',
        start: "top 100%",
        scrub: 1,
      }
    })

    // Prep TL
    prydzTL.set(".ep-2", {scale: 0,})
    gsap.set(".ep-2", {scale: 0,})
    prydzTL.set(".ep-3", {scale: 0,})
    gsap.set(".ep-3", {scale: 0,})

    // Hide Birds
    prydzTL.fromTo(".brand-birds img", {opacity: 1}, {opacity: 0, ease: "power1.out", stagger: 0.2}, 0)

    // Highlight brand text
    prydzTL.to('.prydzTL-trigger span', {
      color: "var(--color-cream)",
      duration: 0.2,
      scale: 1.2
    }, 0)

    // Scale in Main image
    prydzTL.fromTo(".prydz-1", {scale: 0}, {
      scale: 1,
      //duration: 1,
      ease: "power1.inOut",
    }, 0)

    // Scale and position left image
    prydzTL.to(".ep-2", {
      scale: 1,
      //x: -vw(20),
      left: 0,
      top: '30px',
      //y: -vh(3),
      //duration: 1,
      ease: "power1.inOut",
    }, 0.1)

    // Scale and position right image
    prydzTL.to(".ep-3", {
      scale: 1,
      right: 0,
      bottom: '20px',
      // x: vw(15),
      // y: vh(13),
      //duration: 1,
      ease: "power1.inOut",
    }, 0.2)


    // -----------------------------------------
    // KIXX TIMELINE
    // -----------------------------------------

    const kixxMarkerSplit = new SplitText('.kixx-marker', {type: "chars"});

    const kixxTL = gsap.timeline({
      scrollTrigger: {
        id: 'kixxTL',
        // markers: {
        //   indent: 100,
        //   startColor: "white",
        //   endColor: "white"
        // },
        trigger: '.kixxTL-trigger',
        start: "bottom 80%",
        endTrigger: ".brand-list",
        end: "bottom 50%",
        scrub: 1,
      }
    })
    // Highlight brand text
    kixxTL.to('.kixxTL-trigger span', {
      color: "var(--color-cream)",
      duration: 0.2,
      scale: 1.25
    }, 0)
    // Fade out Prydz main image
    kixxTL.to(".ep-1", {
      opacity: 0,
      duration: 0.3,
      ease: "sine.inOut",
    }, 0.1)
    // Transform prydz main image container to kixx rectangle bg
    kixxTL.fromTo(".prydz-1", {
      maxWidth: '100%',
      maxHeight: '100%',
    }, {
      backgroundColor: "var(--color-primary)",
      width: "43%",
      maxWidth: '300px',
      height: "100%",
      maxHeight: '555px',
      right: '25%',
      yPercent: 0,
      duration: 0.35,
      ease: "power1.inOut",
    }, 0.1)
    // Show pseudo element [needed for player bg]
    kixxTL.to(".prydz-1", {
      "--before-opacity": 1,
      duration: 0,
    }, 0.1)
    // Fade out other prydz images
    kixxTL.fromTo(".ep-2, .ep-3", {opacity: 1}, {opacity: 0, duration: 0.2, ease: "power1.inOut",}, 0.1)
    // Hide Prydz main image container bg
    kixxTL.to(".brand-prydz ", {
      backgroundColor: 'transparent',
      duration: 0,
      ease: "sine.inOut",
    }, 0.4)
    // Animate in players
    kixxTL.to('.kixx-4', {
      opacity: 1,
      duration: 0.3,
      x: 0,
      ease: "sine.inOut"
    }, 0.25)
    kixxTL.to('.kixx-3', {
      opacity: 1,
      rotate: 30,
      duration: 0.2,
      ease: "power2.inOut"
    }, 0.45)
    kixxTL.to('.kixx-2', {
      opacity: 1,
      rotate: 0,
      duration: 0.2,
      ease: "power2.inOut"
    }, 0.5)
    kixxTL.to('.kixx-1', {
      opacity: 1,
      rotate: -30,
      duration: 0.2,
      ease: "power2.inOut"
    }, 0.55)
    // Fade in illustration
    kixxTL.fromTo('.kixx-svg', {opacity: 0, scale: 1}, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      // x: -40,
      ease: "power1.inOut"
    }, 0.65)
    // Animate Marker Text
    kixxTL.add(animateMarker(kixxMarkerSplit.chars), 0.6)


    // -----------------------------------------
    // BRAND LIST
    // -----------------------------------------


    // Brand Titles Scroll Trigger
    brands.forEach((brand, i) => {

      // Gently fade in at bottom of viewport
      gsap.fromTo(brand,
        {opacity: 0},
        {
          opacity: 1, duration: 0.4,
          ease: "sine.inOut",
          scrollTrigger: {
            trigger: brand,
            start: 'top 95%',
            end: "bottom top",
            toggleActions: 'restart complete pause reverse',
          }
        }
      )

      // Prep rotation
      const maxRotation = 3;
      let rotation = 0;

      // Give each element a random direction: either +1 or -1
      const direction = gsap.utils.random([1, -1]);

      // Create scroll trigger
      ScrollTrigger.create({
        trigger: brand,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const velocity = self.getVelocity();

          // Apply scroll-driven rotation * direction
          rotation += velocity * 0.001 * direction;

          // Damping
          rotation *= 0.9;

          // Clamp
          rotation = gsap.utils.clamp(-maxRotation, maxRotation, rotation);

          gsap.to(brand, {
            rotate: rotation,
            ease: "none",
            duration: 0.12
          });
        }
      });


    })

  })

})


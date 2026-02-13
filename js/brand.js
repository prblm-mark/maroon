import {animateMarker} from "./intro.js";

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText)


// Brand Intro Animation

const brandBtn = document.querySelector('.brand-btn')
const brandScribble = document.querySelector(".brand-title svg path");
const brandMarker = document.querySelector(".brand-marker");

// Scribble SVG prep
const brandScribbleLength = brandScribble.getTotalLength();
brandScribble.style.strokeDasharray = brandScribbleLength;
brandScribble.style.strokeDashoffset = brandScribbleLength;

// Create split before timeline
const brandMarkerSplit = new SplitText(brandMarker, {type: "chars"});

// Create Brand timeline
const brandTimeline = gsap.timeline({paused: true});

// Scribble across top of title text
brandTimeline.to(brandScribble, {
  strokeDashoffset: 0,
  duration: 0.9,
  ease: "circ.inOut",
})
// Add marker text
brandTimeline.add(animateMarker(brandMarkerSplit.chars), "-=0.2")
  // Fade in CV Button
  .fromTo(brandBtn, {
      opacity: 0,
    },
    {
      opacity: 1,
      duration: 1,
      ease: "sine.in",
    }, "-=0.5");


// Export the timeline for use in work.js
export default brandTimeline;



"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";


type Scene = {
  id: string;
  theme: "friends" | "bigbang" | "b99" | "modern";
  label: string;
  title: string;
  paragraph: string;
  image: string;
  bg: string;
  text: string;
  accent: string;
};


/* ==========================================================
   SCENES
========================================================== */

const scenes: Scene[] = [

  /* =========================
     FRIENDS 01
  ========================= */

  {
    id: "friends-1",

    theme: "friends",

    label:
      "RANDOM BEACH • HOPEFULLY IN BAREILY IDK",

    title:
      "THE ONE\nWHERE YOU\nWERE\nJUST\nA\nKIDDO",

    paragraph:
      "Because every good story needs a banger pilot episode. Hopefully no Jellyfish stung u here",

    image: "/images/friends/friends1.jpeg",

    bg:"#d9c9e8",

    text:"#55404d",

    accent:"#c59b62",
  },


  /* =========================
     FRIENDS 02
  ========================= */

  {
    id:"friends-2",

    theme:"friends",

    label:
      "HB3 • MANIPAL",

    title:
      "THE ONE\nWITH THE\nMOST NORMAL\nDAY EVER",

    paragraph:
      "Even the most basic day with you is sooo fun . Could we be any more stupid ? ",

    image: "/images/friends/friends2.jpeg",

    bg:"#d9c9e8",

    text:"#55404d",

    accent:"#c59b62",
  },


  /* =========================
     FRIENDS 03
  ========================= */

  {
    id:"friends-3",

    theme:"friends",

    label:
      "PANCAKES PLACE • NEAR SILBATTI",

    title:
      "THE ONE\nWHERE WE\nCOULD NOT\nSTOP EATING",

    paragraph:
      "Priyansh doesnt share food ? naah i love sharing SPECIALLY PANCAKES. MONKA BANG",

    image: "/images/friends/friends3.jpeg",

    bg:"#d9c9e8",

    text:"#55404d",

    accent:"#c59b62",
  },


  /* =========================
     FRIENDS 04
  ========================= */

  {
    id:"friends-4",

    theme:"friends",

    label:
      "CENTRAL PERK • MANIPAL GATE 3",

    title:
      "THE ONE\nWHERE WE\nMADE REELS\nWITH F.R.I.E.N.D.S",

    paragraph:
      "  My EYES ,My EYES, We are not great at dancing , can we interest you in a srcastic comment ? .",

    image: "/images/friends/friends4.jpeg",

    bg:"#d9c9e8",

    text:"#55404d",

    accent:"#c59b62",
  },


  /* ========================================================
     BIG BANG THEORY
  ======================================================== */

  {
    id:"bigbang-1",

    theme:"bigbang",

    label:
      "PASADENA • PARKING LOT",

    title:
      "THE MOHIT \nCHAUHAN\nOPENING NIGHT\nEXCITATION",

    paragraph:
      "Our first ever fest together. Thankfully this wasnt a costume party. I would totally be captain america. U could be anything else. ",

    image: "/images/bigbang/bigbang1.jpeg",

    bg:"#152347",

    text:"#f5f2e9",

    accent:"#f2c94c",
  },


  {
    id:"bigbang-2",

    theme:"bigbang",

    label:
      "GHAZIABAD • THE GREAT WINTER OF 2025",

    title:
      "THE BUNNY \n \n TRIALS \n EXPEDITION",

    paragraph:
      "U JUST LOOK SOOOOOOOOO CUTEEEEE FUYIOHHHHHHHH!!!!!!!. If i were meemaw id call u moonpie.",

    image: "/images/bigbang/bigbang2.jpeg",

    bg:"#152347",

    text:"#f5f2e9",

    accent:"#f2c94c",
  },

  {
  id:"bigbang-3",

  theme:"bigbang",

  label:"HOLI WARZONE • SAY NO TO BHAANG",

  title:
    "THE RAIN DANCE\n SCATTERING",

  paragraph:
    "Our first holi together. Glad it was not paintball or u would have shot me in the face. I'm not crazy , my mother had me tested, BAZINGA",

  image:"/images/bigbang/bigbang3.jpeg",

  bg:"#152347",

  text:"#f5f2e9",

  accent:"#f2c94c",
},

{
  id:"bigbang-4",

  theme:"bigbang",

  label:"PASADENA • APARTMENT 4A",

  title:
    "THE NITTE ROAD\nSYNDROME",

  paragraph:
    "Gotta knock 3 times just to be safe from the guards. they are everywhere.",

  image:"/images/bigbang/bigbang4.jpeg",

  bg:"#152347",

  text:"#f5f2e9",

  accent:"#f2c94c",
},

  /* ========================================================
     BROOKLYN 99
  ======================================================== */

  {
    id:"b99-1",

    theme:"b99",

    label:
      "NYPD • PRECINCT 99",

    title:
      "I GOT TO \nSEE 4 DRINK\nASHI",

    paragraph:
      "The evidence is overwhelming, title of your ... HALLOWEEN HEIST AHH DAY.",

    image:"/images/b99/b991.jpeg",

    bg:"#102e43",

    text:"#ffffff",

    accent:"#f4c542",
  },


  {
    id:"b99-2",

    theme:"b99",

    label:
      "HATTI KAPPI • CHEF TOUCH",

    title:
      "A TALE OF 5 BANDITS",

    paragraph:
      "This was like our shaw's. jagath was the charles boyle. jagath was terry, NINE NINEEE",

    image:"/images/b99/b992.jpeg",

    bg:"#102e43",

    text:"#ffffff",

    accent:"#f4c542",
  },

  {
  id:"b99-3",

  theme:"b99",

  label:"SYED HOUSE • SATHNUR",

  title:
    "LIGHTS HAD TO \n  BE OUT",

  paragraph:
    "I could have sung I want it that way but u would be asleep before i even start to.",

  image:"/images/b99/b993.jpeg",

  bg:"#102e43",

  text:"#ffffff",

  accent:"#f4c542",
},

{
  id:"b99-4",

  theme:"b99",

  label:"NYPD • NINE-NINE",

  title:
    "MY 2 FAV \n THINGS TO \n TASTE ON \n BOTH HANDS",

  paragraph:
    "Cool. Cool cool cool.Cool. Cool cool cool.\nNo doubt.No doubt\nNo doubt",

  image:"/images/b99/b994.jpeg",

  bg:"#102e43",

  text:"#ffffff",

  accent:"#f4c542",
},

  /* ========================================================
     MODERN FAMILY
  ======================================================== */

  {
    id:"modern-1",

    theme:"modern",

    label:
      "EVERY PLACE . ALL AT ONCE",

    title:
      "THE MOST \n RANDOM DATE \n EVER",

    paragraph:
      "When life gives u a normal coffee date, go everywhere else, life will be like whatttt.",

    image:"/images/modern/modern1.jpeg",

    bg:"#f1ece3",

    text:"#393434",

    accent:"#dd634e",
  },


  {
    id:"modern-2",

    theme:"modern",

    label:
      "TAKA'S PIZZA . WHITETOWN",

    title:
      "PONDI CHERRY",

    paragraph:
      "Go to a trip with someone who looks sexy disappointed",

    image:"/images/modern/modern2.jpeg",

    bg:"#f1ece3",

    text:"#393434",

    accent:"#dd634e",
  },

  {
  id:"modern-3",

  theme:"modern",

  label:"BIG BREWSKY: LAST TIME",

  title:
    "LAST YEAR \n ASHI BDAYYY",

  paragraph:
    "Watch the sunset from here atleast once a day. dont buy any food or drinks though. ",

  image:"/images/modern/modern3.jpeg",

  bg:"#f1ece3",

  text:"#393434",

  accent:"#dd634e",
},

{
  id:"modern-4",

  theme:"modern",

  label:"APT APT . APT APT",

  title:
    "THIS KINDA IS\n LIKE A \n MODERN FAMILY",

  paragraph:
    "If u love something, set it free , unless its gulia , she will run away .",

  image:"/images/modern/modern4.jpeg",

  bg:"#f1ece3",

  text:"#393434",

  accent:"#dd634e",
},

];



/* ==========================================================
   COLOR HELPERS
========================================================== */

function hexToRgb(hex:string){

  const clean =
    hex.replace("#","");


  return {

    r:parseInt(clean.substring(0,2),16),

    g:parseInt(clean.substring(2,4),16),

    b:parseInt(clean.substring(4,6),16),

  };

}


function mixColors(
  first:string,
  second:string,
  amount:number
){

  const a =
    hexToRgb(first);

  const b =
    hexToRgb(second);


  return `rgb(
    ${Math.round(a.r+(b.r-a.r)*amount)},
    ${Math.round(a.g+(b.g-a.g)*amount)},
    ${Math.round(a.b+(b.b-a.b)*amount)}
  )`;

}
/* ==========================================================
   MAIN COMPONENT
========================================================== */


export default function Home(){


const [scrollProgress,setScrollProgress]
=
useState(0);



/* ==========================================================
   MUSIC SYSTEM
========================================================== */


const audioRef =
useRef<HTMLAudioElement | null>(null);


const fadeRef =
useRef<NodeJS.Timeout | null>(null);


const currentMusic =
useRef<string>("");



const [musicStarted,setMusicStarted] =
useState(false);


const [musicPlaying,setMusicPlaying] =
useState(false);



const songs = {

  friends:
    "/music/friends.mp3",

  bigbang:
    "/music/tbbt.mp3",

  b99:
    "/music/b99.mp3",

  modern:
    "/music/mf.mp3",

};




useEffect(()=>{


const audio =
new Audio();


audio.loop = true;

audio.volume = 0;


audioRef.current =
audio;



return()=>{

audio.pause();

audioRef.current=null;

};


},[]);






/* ==========================================================
   FADE BETWEEN SONGS
========================================================== */


const fadeToSong =
(song:string)=>{


const audio =
audioRef.current;


if(!audio)
return;



if(currentMusic.current === song)
return;



currentMusic.current =
song;



if(fadeRef.current){

clearInterval(
fadeRef.current
);

}




// fade out old song

const fadeOut =
setInterval(()=>{


audio.volume =
Math.max(
0,
audio.volume - 0.05
);



if(audio.volume <= 0){


clearInterval(
fadeOut
);



audio.src =
song;


audio.currentTime = 0;


audio.play()
.then(()=>{


const fadeIn =
setInterval(()=>{


audio.volume =
Math.min(
0.45,
audio.volume + 0.05
);



if(audio.volume >= 0.45){


clearInterval(
fadeIn
);


}


},100);


})
.catch(()=>{});



}


},100);



};






/* ==========================================================
   START MUSIC
========================================================== */


const startMusic =
async()=>{


const audio =
audioRef.current;


if(!audio)
return;



try{


currentMusic.current =
songs.friends;


audio.src =
songs.friends;


audio.volume = 0;



await audio.play();



const fadeIn =
setInterval(()=>{


audio.volume =
Math.min(
0.45,
audio.volume + 0.05
);



if(audio.volume >= 0.45){

clearInterval(
fadeIn
);

}


},100);



setMusicStarted(true);

setMusicPlaying(true);



}

catch(error){

console.log(
"Music error:",
error
);

}


};







/* ==========================================================
   PLAY / PAUSE
========================================================== */


const toggleMusic =
async()=>{


const audio =
audioRef.current;


if(!audio)
return;



if(audio.paused){


await audio.play();


setMusicPlaying(true);


}

else{


audio.pause();


setMusicPlaying(false);


}


};







/* ==========================================================
   SCROLL TRACKING
========================================================== */


useEffect(()=>{


const updateScroll = ()=>{


const maxScroll =
document.documentElement.scrollHeight -
window.innerHeight;



if(maxScroll <= 0)
return;



const value =
window.scrollY /
maxScroll;



setScrollProgress(
Math.max(
0,
Math.min(
1,
value
)
)
);



};



window.addEventListener(
"scroll",
updateScroll,
{
passive:true
}
);



updateScroll();



return()=>{


window.removeEventListener(
"scroll",
updateScroll
);


};


},[]);






/* ==========================================================
   CURRENT SCENE
========================================================== */


const scenePosition =
scrollProgress *
(scenes.length - 1);



const currentIndex =
Math.min(
Math.floor(scenePosition),
scenes.length - 2
);



const transition =
scenePosition -
currentIndex;



const current =
scenes[currentIndex];



const next =
scenes[currentIndex + 1];







/* ==========================================================
   CHANGE SONG WHEN SHOW CHANGES
========================================================== */


useEffect(()=>{


if(!musicStarted)
return;



if(current.theme === "friends"){


fadeToSong(
songs.friends
);


}



if(current.theme === "bigbang"){


fadeToSong(
songs.bigbang
);


}



if(current.theme === "b99"){


fadeToSong(
songs.b99
);


}



if(current.theme === "modern"){


fadeToSong(
songs.modern
);


}



},[
current.theme,
musicStarted
]);







/* ==========================================================
   COLORS
========================================================== */


const background =
mixColors(
current.bg,
next.bg,
transition
);



const textColor =
mixColors(
current.text,
next.text,
transition
);



const accentColor =
mixColors(
current.accent,
next.accent,
transition
);





/* ==========================================================
   IMAGE CROSSFADE
========================================================== */


const currentImageOpacity =
transition < 0.5

?

1

:

1 -
((transition - 0.5) * 2);




const nextImageOpacity =
transition < 0.5

?

0

:

((transition - 0.5) * 2);
/* ==========================================================
   RENDER
========================================================== */


return (

<main

className={`website ${current.theme}`}

style={{

"--background": background,

"--text": textColor,

"--accent": accentColor,

} as React.CSSProperties}

>



{/* ==================================================
    BACKGROUND
================================================== */}

<div className="background"/>





{/* ==================================================
    FIXED IMAGE AREA
================================================== */}


<div className="visual-layer">


<div className="image-wrapper">



<img

src={current.image}

alt=""

className="scene-image"

style={{

opacity:
currentImageOpacity

}}

/>





<img

src={next.image}

alt=""

className="scene-image next-image"

style={{

opacity:
nextImageOpacity

}}

/>







{/* ==================================================
    FRIENDS FRAME
================================================== */}



<div

className="friends-frame"

style={{

opacity:

current.theme === "friends"

?

1

:

0

}}

>



<div className="frame-top"/>

<div className="frame-bottom"/>

<div className="frame-left"/>

<div className="frame-right"/>



<div className="corner corner-tl"/>

<div className="corner corner-tr"/>

<div className="corner corner-bl"/>

<div className="corner corner-br"/>



</div>

{/* ==================================================
    BIG BANG ORBIT FRAME
================================================== */}

<svg
  className="bigbang-orbit"
  viewBox="0 0 600 700"
  style={{
    opacity: current.theme === "bigbang" ? 1 : 0,
  }}
>
  <defs>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <ellipse
    cx="300"
    cy="350"
    rx="245"
    ry="315"
    className="orbit orbit1"
  />

  <ellipse
    cx="300"
    cy="350"
    rx="245"
    ry="315"
    transform="rotate(60 300 350)"
    className="orbit orbit2"
  />

  <ellipse
    cx="300"
    cy="350"
    rx="245"
    ry="315"
    transform="rotate(-60 300 350)"
    className="orbit orbit3"
  />

  <circle
    className="electron electron1"
    cx="300"
    cy="35"
    r="8"
  />

  <circle
    className="electron electron2"
    cx="545"
    cy="350"
    r="8"
  />

  <circle
    className="electron electron3"
    cx="300"
    cy="665"
    r="8"
  />
</svg>

{/* ==================================================
    BROOKLYN 99 POLICE FRAME
================================================== */}

<div
  className="b99-frame"
  style={{
    opacity: current.theme === "b99" ? 1 : 0,
  }}
>

  <div className="b99-border"></div>

  <div className="tape tape-tl"></div>
  <div className="tape tape-tr"></div>
  <div className="tape tape-bl"></div>
  <div className="tape tape-br"></div>

  <div className="evidence-pin pin1"></div>
  <div className="evidence-pin pin2"></div>
  <div className="evidence-pin pin3"></div>
  <div className="evidence-pin pin4"></div>

</div>

{/* ==================================================
    MODERN FAMILY WOOD FRAME
================================================== */}

<div
  className="modern-frame"
  style={{
    opacity: current.theme === "modern" ? 1 : 0,
  }}
>

  <div className="modern-wood"></div>

  <div className="modern-inner"></div>

  <div className="hanger-line"></div>

  <div className="hanger-hook"></div>

  <div className="leaf leaf-left">❋</div>

  <div className="leaf leaf-right">❋</div>

</div>

</div>


</div>







{/* ==================================================
    DECORATIONS
================================================== */}



<div className="decorations">





{/* FRIENDS */}


<div

className="friends-decoration coffee"

style={{

opacity:

current.theme==="friends"

?

1

:

0

}}

>

☕

</div>




<div

className="friends-decoration star"

style={{

opacity:

current.theme==="friends"

?

1

:

0

}}

>

✦

</div>




<div

className="friends-decoration heart"

style={{

opacity:

current.theme==="friends"

?

1

:

0

}}

>

♡

</div>







{/* BIG BANG */}



<div

className="bigbang-decoration equation"

style={{

opacity:

current.theme==="bigbang"

?

1

:

0

}}

>

E = mc²

</div>




<div

className="bigbang-decoration pi"

style={{

opacity:

current.theme==="bigbang"

?

1

:

0

}}

>

π

</div>




<div

className="bigbang-decoration atom"

style={{

opacity:

current.theme==="bigbang"

?

1

:

0

}}

>

⚛

</div>







{/* BROOKLYN 99 */}



<div

className="b99-decoration badge"

style={{

opacity:

current.theme==="b99"

?

1

:

0

}}

>

99

</div>




<div

className="b99-decoration evidence"

style={{

opacity:

current.theme==="b99"

?

1

:

0

}}

>

EVIDENCE

</div>







{/* MODERN FAMILY */}



<div

className="modern-decoration house"

style={{

opacity:

current.theme==="modern"

?

1

:

0

}}

>

♧

</div>



<div

className="modern-decoration modern-heart"

style={{

opacity:

current.theme==="modern"

?

1

:

0

}}

>

♥

</div>



</div>







{/* ==================================================
    TOP LABEL
================================================== */}



<div

className="top-label"

style={{

color:textColor

}}

>

{current.label}

</div>








{/* ==================================================
    STORY CONTENT
================================================== */}



<div className="story">


{

scenes.map(

(scene,index)=>(


<section

key={scene.id}

className={`story-section ${scene.theme}`}

>


<div className="story-content">


<div className="section-number">

{

String(index+1)

.padStart(
2,
"0"
)

}

</div>




<h1

className={`heading-${scene.theme}`}

>


{

scene.title

.split("\n")

.map(

(line,i)=>(

<span key={i}>

{line}

<br/>

</span>

)

)

}


</h1>



<div className="story-paragraph">

    <p
        className={`paragraph-${scene.theme}`}
        style={{ whiteSpace: "pre-line" }}
    >
        {scene.paragraph}
    </p>

</div>



</div>


</section>



)

)


}



</div>







{/* ==================================================
    PROGRESS DOTS
================================================== */}



<div

className="progress"

style={{

color:accentColor

}}

>


{

scenes.map(

(scene,index)=>{


const sceneStart =
index /
(scenes.length - 1);



const active =
Math.abs(
scrollProgress -
sceneStart
)
<
0.08;



return (

<span

key={scene.id}

className={`progress-dot ${
active
?
"active"
:
""
}`}

/>

);



}

)

}



</div>








{/* ==================================================
    MUSIC START SCREEN
================================================== */}



{

!musicStarted && (


<div className="music-start-screen">


<div className="music-start-card">



<div className="music-start-icon">

♫

</div>




<div className="music-start-title">

A LITTLE SOMETHING

</div>




<div className="music-start-subtitle">

Press play before the story begins

</div>




<button

className="music-start-button"

onClick={startMusic}

>

▶ START THE STORY

</button>




</div>


</div>


)

}







{/* ==================================================
    MUSIC CONTROL
================================================== */}



{

musicStarted && (


<button

className="music-control"

onClick={toggleMusic}

>


{

musicPlaying

?

"♫"

:

"🔇"

}



</button>


)

}



</main>


);

}
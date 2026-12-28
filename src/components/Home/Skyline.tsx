/** Entoto and the rooftops behind the block. Drawn, so it is there on the first frame. */
const Skyline = () => (
  <svg viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[58%] md:h-1/2 w-full">
    <path fill="#a8385a" d="M0 230 Q140 150 300 196 T610 150 T900 190 T1190 132 T1440 200 V460 H0Z" />
    <path fill="#7d2149" d="M0 296 Q180 232 390 276 T760 246 T1110 286 T1440 250 V460 H0Z" />
    <g fill="#5a1539">
      <path d="M0 330h92v-46h74v176H0zM182 300h58v-22h20v22h36v160H182zM312 352h118v108H312zM446 268l34-26 34 26v192h-68zM530 326h96v134h-96zM642 296h70v164h-70zM728 344h120v116H728zM1210 306h84v154h-84zM1310 268h54v-20h18v20h58v192h-130z" />
      {/* Water tanks and an aerial, as on every roof in the city. */}
      <path d="M30 312h26v18H30zM336 334h26v18h-26zM560 308h26v18h-26zM770 326h26v18h-26zM1238 288h26v18h-26zM394 352v-34h3v34zM384 324h23v3h-23z" />
    </g>
    <g fill="#ffb84a">
      <path d="M22 356h14v18H22zM62 388h14v18H62zM112 310h14v18h-14zM204 326h14v18h-14zM250 372h14v18h-14zM338 376h14v18h-14zM396 408h14v18h-14zM472 296h14v18h-14zM548 350h14v18h-14zM592 390h14v18h-14zM664 322h14v18h-14zM760 372h14v18h-14zM1232 336h14v18h-14zM1330 296h14v18h-14zM1398 340h14v18h-14z" />
    </g>
  </svg>
);

export default Skyline;

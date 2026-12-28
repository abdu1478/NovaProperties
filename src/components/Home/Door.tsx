/** The front door of the block, left ajar with the light on. */
const Door = () => (
  <svg viewBox="0 0 360 420" aria-hidden="true" className="h-full w-full">
    <path fill="#f0aeb5" d="M0 0h360v420H0z" />
    <path fill="#d98a96" d="M0 330h360v90H0z" />
    <path fill="#fbd9d9" d="M84 420V150a96 96 0 0 1 192 0v270z" />
    <path fill="#ffb84a" d="M100 420V150a80 80 0 0 1 160 0v270z" />
    <path fill="#8f1b48" d="M100 420V150a80 80 0 0 1 80-80c26 14 40 44 40 84v252z" />
    <path fill="#6d1236" d="M120 178h74v86h-74zM120 284h74v92h-74z" />
    <circle cx="207" cy="276" r="6" fill="#ffb84a" />
    <path fill="#2e0b20" d="M296 176h36v26h-36z" />
    <path fill="#ffb84a" d="M308 202h12v14h-12z" />
    <path fill="#fbd9d9" d="M64 404h232v16H64z" />
  </svg>
);

export default Door;

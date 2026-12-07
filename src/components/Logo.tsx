import logoSrc from '../assets/images/ITGS Logo.png';

/** `lazy` defers loading for logos placed below the first screen (for example in a footer). */
const Logo = ({ lazy = false }: { lazy?: boolean }) => (
  <span className="flex size-14 items-center justify-center md:size-16">
    <img src={logoSrc} alt="ITGS" width="64" height="64" loading={lazy ? 'lazy' : undefined} decoding="async" className="size-14 object-contain md:size-16" />
  </span>
);

export default Logo;

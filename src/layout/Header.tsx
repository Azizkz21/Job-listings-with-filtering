export default function Header() {
  return (
    <header>
      <picture>
        <source
          media="(min-width:1024px)"
          srcSet="/images/bg-header-desktop.svg"
        />
        <img
          src="/images/bg-header-mobile.svg"
          height={183}
          className="w-full bg-primary object-cover"
          loading="lazy"
          alt="bg"
        />
      </picture>
    </header>
  );
}

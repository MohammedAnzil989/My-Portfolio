export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background px-4 py-5">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-center sm:text-left text-xs text-foreground/45">
        <span>&copy; {currentYear} Portfolio</span>
        <span>Design &amp; code by Mohammed Anzil</span>
      </div>
    </footer>
  );
}

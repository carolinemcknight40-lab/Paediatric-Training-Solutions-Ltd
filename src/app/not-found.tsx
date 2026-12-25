import { ButtonLink } from "@/components/ui";
export default function NotFound() {
  return (
    <main id="main-content" className="section">
      <div className="container">
        <p className="eyebrow">Page not found</p>
        <h1>
          Let’s get you <em>back.</em>
        </h1>
        <p>We couldn’t find the page you requested.</p>
        <ButtonLink href="/">Return Home</ButtonLink>
      </div>
    </main>
  );
}

import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container page center">
      <h1>Page not found</h1>
      <p className="lead">This recipe may have moved. Try one of these instead.</p>
      <Link className="btn btn--primary" href="/recipes/">Browse All Recipes</Link>
    </div>
  );
}

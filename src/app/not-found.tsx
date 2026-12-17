import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center">
      <div className="grid-bg absolute inset-0" />
      <div className="wrap relative">
        <p className="mono text-mute">ERROR 404 · COORDINATES NOT FOUND</p>
        <h1 className="display mt-6 text-[clamp(48px,9vw,140px)]">Off the grid.</h1>
        <Link href="/" className="btn btn-primary mt-10">Back to home →</Link>
      </div>
    </section>
  );
}

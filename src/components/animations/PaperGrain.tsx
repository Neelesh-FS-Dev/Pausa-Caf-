/** Static paper grain over the page. No animation, no pointer events. */
export function PaperGrain() {
  return (
    <div
      aria-hidden="true"
      className="grain pointer-events-none fixed inset-0 -z-10 opacity-[0.05]"
    />
  )
}

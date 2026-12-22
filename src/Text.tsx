const MARK = '[TO CONFIRM]'

/** Renders copy with any "[TO CONFIRM]" marker highlighted. */
export function Text({ children }: { children: string }) {
  return children.split(MARK).map((part, i) => (
    <span key={i}>
      {i > 0 && <mark>To confirm</mark>}
      {part}
    </span>
  ))
}

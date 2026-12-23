/** Decorative photo from public/images, so it has no alt text. */
export const Photo = ({ name, className, lazy }: { name: string; className?: string; lazy?: boolean }) => (
  <img src={`${import.meta.env.BASE_URL}images/${name}.webp`} alt="" className={className} loading={lazy ? 'lazy' : undefined} />
)

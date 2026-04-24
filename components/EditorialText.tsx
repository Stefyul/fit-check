import { renderEmphasis } from '@/lib/trips';

export function EditorialText({
  text,
  className = '',
  emClassName = 'text-maroon not-italic',
}: {
  text: string;
  className?: string;
  emClassName?: string;
}) {
  const parts = renderEmphasis(text);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.type === 'em' ? (
          <em key={i} className={emClassName}>
            {p.content}
          </em>
        ) : (
          <span key={i}>{p.content}</span>
        )
      )}
    </span>
  );
}

import Link from 'next/link';
import { Wordmark } from './Wordmark';

export function TopNav({ crumb }: { crumb?: React.ReactNode }) {
  return (
    <nav className="flex items-center justify-between border-b border-ink/10 px-6 py-4 md:px-10">
      <Link href="/" className="transition-opacity hover:opacity-70">
        <Wordmark size="sm" />
      </Link>
      {crumb && <div className="mono-label text-ink/55">{crumb}</div>}
    </nav>
  );
}

export function Wordmark({
  size = 'sm',
  className = '',
}: {
  size?: 'sm' | 'lg' | 'xl';
  className?: string;
}) {
  const sizes = {
    sm: 'text-[18px]',
    lg: 'text-[48px]',
    xl: 'text-[96px] md:text-[120px]',
  };
  return (
    <span className={`wordmark ${sizes[size]} ${className}`}>
      fit<span className="wordmark-slash">/</span>check
    </span>
  );
}

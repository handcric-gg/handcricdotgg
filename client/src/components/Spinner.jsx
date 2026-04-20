/**
 * Generic loading spinner.
 * @param {'sm'|'md'|'lg'} size
 */
export default function Spinner({ size = 'md' }) {
  const sizeMap = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-[3px]',
  };

  return (
    <div
      className={`${sizeMap[size]} rounded-full border-surface-600 border-t-brand-500 animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );
}

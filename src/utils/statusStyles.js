// Helper to map friend status to exact Figma badge colors and labels
export function getStatusBadge(status) {
  const normalized = (status || '').toLowerCase();

  if (normalized === 'overdue') {
    return { label: 'Overdue', className: 'bg-[#ef4444] text-white' };
  }
  if (normalized === 'almost due') {
    return { label: 'Almost Due', className: 'bg-[#efad44] text-white' };
  }
  return { label: 'On Track', className: 'bg-[#244d3f] text-white' };
}

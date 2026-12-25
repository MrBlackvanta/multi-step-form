export function ignoreRepeatClick(event: React.MouseEvent) {
  if (event.detail < 2) return;

  event.preventDefault();
  event.stopPropagation();
}

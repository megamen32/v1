'use client';

export const runningGagLines = [
  { text: 'Для вашей безопасности.', style: 'text-xs text-neutral-600 italic' },
  { text: 'Для вашей безопасности подтвердите email.', style: 'text-xs text-neutral-600 italic' },
  { text: 'Для вашей безопасности подтвердите телефон.', style: 'text-xs text-neutral-500 italic' },
  { text: 'Для вашей безопасности подтвердите возраст.', style: 'text-xs text-neutral-500 italic' },
  { text: 'Для вашей безопасности подтвердите лицо.', style: 'text-xs text-neutral-500 italic' },
  { text: 'Для вашей безопасности подтвердите, что это действительно ваше лицо.', style: 'text-xs text-neutral-600 italic' },
  { text: 'Для вашей безопасности подтвердите, что вы всё ещё вы.', style: 'text-xs text-neutral-500 italic' },
  { text: 'Для вашей безопасности интернет был отключён.', style: 'text-xs text-neutral-700 italic' },
];

export function RunningGag({ index }: { index: number }) {
  const line = runningGagLines[index];
  if (!line) return null;
  return <p className={line.style}>{line.text}</p>;
}

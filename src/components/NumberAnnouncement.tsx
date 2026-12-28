interface NumberAnnouncementProps {
  announcementKey: number;
  count: number;
  accentHex: string;
  accentRgb: string;
  textPrimary: string;
}

export function NumberAnnouncement({
  announcementKey,
  count,
  accentHex,
  accentRgb,
  textPrimary,
}: NumberAnnouncementProps) {
  return (
    <div
      key={announcementKey}
      aria-hidden="true"
      className="number-glide pointer-events-none select-none flex items-center justify-center text-center"
    >
      <span
        className="type-glide-numeral font-bold"
        style={{
          color: textPrimary,
          textShadow: `0 0 44px rgba(${accentRgb}, 0.82), 0 0 18px ${accentHex}, 0 8px 30px rgba(0, 0, 0, 0.68)`,
        }}
      >
        {count}
      </span>
    </div>
  );
}

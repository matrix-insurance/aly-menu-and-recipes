export function PinButton({ url, media, description }: { url: string; media: string; description: string }) {
  const href = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(media)}&description=${encodeURIComponent(description)}`;
  return (
    <a className="btn btn--pin" href={href} target="_blank" rel="noopener noreferrer">
      📌 Save to Pinterest
    </a>
  );
}

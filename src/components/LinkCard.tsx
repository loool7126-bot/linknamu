"use client";

type LinkCardProps = {
  id: string;
  title: string;
  url: string;
};

export default function LinkCard({ id, title, url }: LinkCardProps) {
  function recordClick() {
    // 페이지 이동을 막지 않고 백그라운드로 전송한다.
    navigator.sendBeacon(`/api/clicks/${id}`);
  }

  return (
    <a
      href={url}
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-4 text-center font-medium transition-colors hover:border-green-700 hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-green-500 dark:hover:bg-stone-800 dark:focus-visible:outline-green-400"
    >
      {title}
    </a>
  );
}

"use client";

import { useEffect, useState } from "react";

type LinkCardProps = {
  id: string;
  title: string;
  url: string;
};

export default function LinkCard({ id, title, url }: LinkCardProps) {
  // 불러오기 전이거나 실패하면 null이며, 이때는 클릭 수를 표시하지 않는다.
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCount() {
      try {
        const response = await fetch(`/api/clicks/${id}`, {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data: { count: number } = await response.json();
        setCount(data.count);
      } catch {
        // 클릭 수를 불러오지 못해도 링크는 그대로 쓸 수 있다.
      }
    }

    loadCount();
    return () => controller.abort();
  }, [id]);

  function recordClick() {
    // 페이지 이동을 막지 않고 백그라운드로 전송한다.
    const queued = navigator.sendBeacon(`/api/clicks/${id}`);
    if (queued) {
      setCount((current) => (current === null ? null : current + 1));
    }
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
      className="relative flex min-h-16 items-center justify-center rounded-xl border border-stone-300 bg-white px-16 py-4 text-center font-medium transition-colors hover:border-green-700 hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-green-500 dark:hover:bg-stone-800 dark:focus-visible:outline-green-400"
    >
      {title}
      {count !== null && (
        <span className="absolute right-4 text-xs font-normal text-stone-600 dark:text-stone-400">
          <span className="sr-only">클릭 </span>
          {count.toLocaleString("ko-KR", { notation: "compact" })}회
        </span>
      )}
    </a>
  );
}

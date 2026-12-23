export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  image: string;
};

// TODO: 보여 주기용 더미 값입니다. 실제 이름, 소개, 사진으로 바꾸세요.
export const profile: ProfileData = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

// TODO: 보여 주기용 더미 주소입니다. 실제 내 링크로 바꾸세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];

import { NewsItem } from "@/types";
import Link from "next/link";

type Props = {
  news: NewsItem[];
};

export function NewsList({ news }: Props) {
  return (
    <ul>
      {news.map((i) => (
        <li><Link href={`/${i.slug}`}>{i.title} eftir {i.author.name}</Link></li>
      ))}
    </ul>
  );
}
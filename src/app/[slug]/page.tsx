import { getNewsItem } from "@/lib/news.api";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function NewsPage({ params }: Props) {
  const { slug } = await params;

  const newsItem = await getNewsItem(slug);

  if (!newsItem.ok) {
    console.log(newsItem)
    if (newsItem.reason === 'not-found') {
        return notFound()
    }
    throw new Error('villa!')
  }



  return (<section>
    <h2>{newsItem.data.title}</h2>
    <p>{newsItem.data.author.name}</p>
    <p>{newsItem.data.intro}</p>
  </section>)
}

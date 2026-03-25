import Image from "next/image";

import { Button } from "@/components/Button";
import { getNews } from "@/lib/news.api";
import { NewsList } from "@/components/NewsList";

export default async function Home() {
  const news = await getNews();

  if (!news.ok) {
    throw new Error('villa!')
  }

  return (
    <div>
      halló heimur!
      <Button>
        <span>Halló ég er takki</span>
      </Button>
      <section>
        <h2>Nýjustu fréttir!</h2>
        <NewsList news={news.data.data} />
      </section>
    </div>
  );
}

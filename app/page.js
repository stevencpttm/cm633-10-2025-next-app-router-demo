import Counter from "@/components/Counter";
import List from "@/components/List";

export default async function () {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  return (
    <div className="p-4">
      <Counter />

      <List data={posts} />
    </div>
  );
}

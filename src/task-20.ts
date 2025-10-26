import axios from "axios";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const fetchPosts = async (): Promise<Post[]> => {
  const response = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts"
  );
  return response.data;
};

async function logThreePosts() {
  const threePosts = (await fetchPosts()).slice(0, 3).map(({ title, body }) => {
    return { title, body };
  });
  console.log(threePosts);
}
logThreePosts();

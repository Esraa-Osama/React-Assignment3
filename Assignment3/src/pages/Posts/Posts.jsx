import { Add } from "../../components/posts/Add";
import PostsList from "../../components/posts/PostsList";
import { Helmet } from "react-helmet";

export default function Posts() {
  return (
    <>
      <Helmet>
        <title>Kudo | Posts</title>
      </Helmet>
      <Add />
      <PostsList />
    </>
  );
}

import axios from "axios";
import { useParams } from "react-router-dom";
import PostItem from "../../components/posts/PostItem";
import { useQuery } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";

export default function PostDetails() {
  const { id } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["post-details", id],
    queryFn: getPostDetails,
  });

  async function getPostDetails() {
    return await axios.get(`${import.meta.env.VITE_BASE_URL}/posts/${id}`, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
  }

  return (
    <section className="py-12">
      <div className="max-w-3xl mx-auto">
        {isLoading && (
          <Skeleton
            className="h-96 mb-4"
            baseColor="#1F2937"
            highlightColor="#111827"
          />
        )}
        {isError && (
          <div className="text-center text-4xl text-red-600">{error}</div>
        )}
        {data && <PostItem post={data.data.post} showAllComments={true} />}
      </div>
    </section>
  );
}

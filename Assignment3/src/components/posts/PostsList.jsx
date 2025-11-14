import { useContext } from "react";
import PostItem from "./PostItem";
import axios from "axios";
import { AuthContext } from "./../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";

export default function PostsList({ isProfile = false }) {
  const { userData } = useContext(AuthContext);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: isProfile ? ["user-posts"] : ["all-posts"],
    queryFn: getPosts,
    enabled: !!userData,
    select: (data) => data.data,
  });

  async function getPosts() {
    const apiUrl = isProfile
      ? `${import.meta.env.VITE_BASE_URL}/users/${userData?._id}/posts`
      : `${import.meta.env.VITE_BASE_URL}/posts?sort=-createdAt`;
    return await axios.get(apiUrl, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
  }

  return (
    <section className="py-12">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col gap-6">
          {isLoading && (
            <Skeleton
              className="h-96 mb-4"
              baseColor="#1F2937"
              highlightColor="#111827"
              count={5}
            />
          )}
          {isError && (
            <div className="text-center text-4xl text-red-600">{error}</div>
          )}
          {data &&
            data.posts.map((post) => {
              return <PostItem key={post._id} post={post} />;
            })}
        </div>
      </div>
    </section>
  );
}

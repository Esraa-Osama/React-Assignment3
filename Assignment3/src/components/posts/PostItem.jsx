import axios from "axios";
import { Card, Label, Textarea } from "flowbite-react";
import { useRef, useState } from "react";
import { AiFillLike } from "react-icons/ai";
import { FaComment } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { Link } from "react-router-dom";
import CommentItem from "./CommentItem";
import CardHeader from "./CardHeader";
import AddComment from "./AddComment";
import { MdOutlineUploadFile } from "react-icons/md";
import AppButton from "../shared/AppButton/AppButton";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function PostItem({ post, showAllComments = false }) {
  const { _id, body, comments, createdAt, image, user } = post;
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef();
  const querClient = useQueryClient();
  const { register, handleSubmit } = useForm();

  const { mutate } = useMutation({
    mutationFn: EditPost,
    onSuccess: () => {
      toast.success("Post Updated Successfullt", {
        theme: "dark",
        position: "top-center",
      });
      setIsEditing(false);
      querClient.invalidateQueries(["all-posts"]);
      querClient.invalidateQueries(["user-posts"]);
      querClient.invalidateQueries(["post-details", _id]);
    },
    onError: () => {
      toast.error("Post Updating failed", {
        theme: "dark",
        position: "top-center",
      });
    },
  });

  async function EditPost(data) {
    const formData = new FormData();
    formData.append("body", data.body);
    if (fileInputRef.current.files[0]) {
      formData.append("image", fileInputRef.current.files[0]);
    }

    return await axios.put(
      `${import.meta.env.VITE_BASE_URL}/posts/${_id}
`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  return (
    <Card>
      <CardHeader
        user={{ ...user, createdAt }}
        postId={_id}
        setIsEditing={setIsEditing}
      />
      {isEditing ? (
        <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">
          <div>
            <div className="mb-2 block">
              <Label htmlFor="post">Edit Post</Label>
            </div>
            <div className="flex items-center gap-6 cursor-pointer">
              <Textarea
                {...register("body")}
                id="post"
                placeholder="Edit Post..."
                rows={2}
                defaultValue={post.body}
              />
              <input
                {...register("image")}
                ref={fileInputRef}
                className="hidden"
                type="file"
              />
              <MdOutlineUploadFile
                onClick={() => fileInputRef.current.click()}
                className="text-4xl"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <AppButton type="submit">Edit Post</AppButton>
            <AppButton
              onClick={() => {
                setIsEditing(false);
              }}
              type="reset"
              color="altenate"
            >
              Cancel
            </AppButton>
          </div>
        </form>
      ) : (
        <>
          <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            {body}
          </h2>
          {image && (
            <img className="h-96 object-contain" src={image} alt={body} />
          )}
        </>
      )}

      <footer>
        <div className="flex justify-between items-center">
          <AiFillLike />

          <div className="flex items-center gap-3">
            <FaComment />
            {comments && comments.length}
          </div>

          <Link to={`/posts/${_id}`}>
            <FaShare />
          </Link>
        </div>
      </footer>

      {comments &&
        comments.length > 0 &&
        (showAllComments ? (
          comments.map((comment) => {
            return <CommentItem key={comment._id} comment={comment} />;
          })
        ) : (
          <CommentItem comment={comments[comments.length - 1]} />
        ))}
      <AddComment post={_id} />
    </Card>
  );
}

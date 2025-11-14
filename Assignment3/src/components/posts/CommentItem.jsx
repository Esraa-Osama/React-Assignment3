import { useState } from "react";
import { Card, Textarea } from "flowbite-react";
import CardHeader from "./CardHeader";
import AppButton from "../shared/AppButton/AppButton";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function CommentItem({ comment }) {
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();
  const { register, handleSubmit } = useForm();

  const { mutate } = useMutation({
    mutationFn: updateComment,
    onSuccess: () => {
      toast.success("Comment Updated Succeffully", {
        theme: "dark",
        position: "top-center",
      });
      queryClient.invalidateQueries(["all-posts"]);
      queryClient.invalidateQueries(["user-posts"]);
      queryClient.invalidateQueries(["post-details"]);
      setIsEditing(false);
    },
    onError: () => {
      toast.error("Comment Updating Failed", {
        theme: "dark",
        position: "top-center",
      });
    },
  });

  async function updateComment(data) {
    return await axios.put(
      `${import.meta.env.VITE_BASE_URL}/comments/${comment._id}
`,
      data,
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
        user={{ ...comment.commentCreator, createdAt: comment.createdAt }}
        commentId={comment._id}
        isComment={true}
        setIsEditing={setIsEditing}
      />
      {isEditing ? (
        <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">
          <Textarea
            className="mb-4"
            {...register("content")}
            id="comment"
            placeholder="Edit Comment..."
            rows={2}
            defaultValue={comment.content}
          />
          <div className="flex gap-4">
            <AppButton type="submit">Edit Comment</AppButton>
            <AppButton
              onClick={() => {
                setIsEditing(false);
              }}
              type="reset"
              color="alternate"
            >
              cancel
            </AppButton>
          </div>
        </form>
      ) : (
        <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white ps-15">
          {comment.content}
        </h3>
      )}
    </Card>
  );
}

import { Textarea } from "flowbite-react";
import AppButton from "./../shared/AppButton/AppButton";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";

export default function AddComment({ post }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm({
    defaultValues: {
      content: "",
    },
  });

  const queryClient = useQueryClient();

  async function createComment(data) {
    const commentData = { ...data, post };

    return await axios.post(
      `${import.meta.env.VITE_BASE_URL}/comments`,
      commentData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: createComment,
    onSuccess: (data) => {
      reset();

      toast.success(data.data.message, {
        theme: "dark",
        position: "top-center",
      });
      queryClient.invalidateQueries(["post-details", post]);
      queryClient.invalidateQueries(["user-posts"]);
      queryClient.invalidateQueries(["all-posts"]);
    },
    onError: () => {
      toast.error("Comment Creation Failed", {
        theme: "dark",
        position: "top-center",
      });
    },
  });

  return (
    <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">
      <Textarea
        {...register("content")}
        id="comment"
        placeholder="Write Something..."
        rows={2}
      />

      <AppButton
        type="submit"
        isLoading={isPending}
        disabled={!isValid || isPending}
      >
        Create Comment
      </AppButton>
    </form>
  );
}

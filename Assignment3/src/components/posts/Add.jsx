import axios from "axios";
import { Card, Label, Textarea } from "flowbite-react";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineUploadFile } from "react-icons/md";
import AppButton from "../shared/AppButton/AppButton";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function Add() {
  const fileInputRef = useRef();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm({
    defaultValues: {
      body: "",
      image: "",
    },
  });

  const queryClient = useQueryClient();

  async function createPost(data) {
    const formData = new FormData();
    formData.append("body", data.body);
    if (fileInputRef.current.files[0]) {
      formData.append("image", fileInputRef.current.files[0]);
    }

    return await axios.post(
      `${import.meta.env.VITE_BASE_URL}/posts`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      reset();
      toast.success("Post Created Successfully", {
        theme: "dark",
        position: "top-center",
      });
      queryClient.invalidateQueries(["user-posts"]);
      queryClient.invalidateQueries(["all-posts"]);
    },
    onError: () => {
      toast.error("Post Creation Failed", {
        theme: "dark",
        position: "top-center",
      });
    },
  });

  return (
    <section className="py-6">
      <div className="max-w-3xl mx-auto">
        <Card>
          <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">
            <div>
              <div className="mb-2 block">
                <Label htmlFor="post">Post something</Label>
              </div>
              <div className="flex items-center gap-6 cursor-pointer">
                <Textarea
                  {...register("body")}
                  id="post"
                  placeholder="Write Something..."
                  rows={2}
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
            <AppButton
              type="submit"
              isLoading={isPending}
              disabled={!isValid || isPending}
            >
              Create Post
            </AppButton>
          </form>
        </Card>
      </div>
    </section>
  );
}

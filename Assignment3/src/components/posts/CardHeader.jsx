import { Avatar, Dropdown, DropdownItem } from "flowbite-react";
import { useContext } from "react";
import { formatDate } from "../../lib/formatDate";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import { AuthContext } from "./../../context/AuthContext";
import { Modal, ModalBody, ModalHeader } from "flowbite-react";
import { useState } from "react";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import AppButton from "./../shared/AppButton/AppButton";

export default function CardHeader({
  user,
  postId,
  commentId,
  isComment = false,
  setIsEditing,
}) {
  const { _id, name, photo, createdAt } = user;
  const { userData } = useContext(AuthContext);
  const [openModal, setOpenModal] = useState(false);

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: deletePostOrComment,
    onSuccess: () => {
      isComment
        ? toast.success("Comment Deleted Successfully", {
            theme: "dark",
            position: "top-center",
          })
        : toast.success("Post Deleted Successfully", {
            theme: "dark",
            position: "top-center",
          });
      setOpenModal(false);
      queryClient.invalidateQueries(["user-posts"]);
      queryClient.invalidateQueries(["all-posts"]);
      queryClient.invalidateQueries(["post-details"]);
    },
    onError: () => {
      isComment
        ? toast.error("Comment Deletion Failed", {
            theme: "dark",
            position: "top-center",
          })
        : toast.error("Post Deletion Failed", {
            theme: "dark",
            position: "top-center",
          });
    },
  });

  async function deletePostOrComment() {
    const apiEndPoint = isComment ? "comments" : "posts";
    const itemId = isComment ? commentId : postId;
    return await axios.delete(
      `${import.meta.env.VITE_BASE_URL}/${apiEndPoint}/${itemId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center">
        <picture>
          <Avatar
            alt={name}
            img={
              !photo.includes("undefined")
                ? photo
                : `${import.meta.env.VITE_BASE_URL}/uploads/default-profile.png`
            }
            rounded
            className="me-4"
          />
        </picture>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            {name}
          </h2>
          <span>{formatDate(createdAt)}</span>
        </div>
      </div>
      {_id === userData?._id && (
        <Dropdown inline label="">
          <DropdownItem
            onClick={() => {
              setIsEditing(true);
            }}
          >
            Edit
          </DropdownItem>
          <DropdownItem
            onClick={() => {
              setOpenModal(true);
            }}
          >
            Delete
          </DropdownItem>
        </Dropdown>
      )}

      <>
        <Modal
          show={openModal}
          size="md"
          onClose={() => setOpenModal(false)}
          popup
        >
          <ModalHeader />
          <ModalBody>
            <div className="text-center">
              <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
              {isComment ? (
                <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                  Are you sure you want to delete this Comment?
                </h3>
              ) : (
                <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                  Are you sure you want to delete this Post?
                </h3>
              )}
              <div className="flex justify-center gap-4">
                <AppButton color="red" onClick={mutate}>
                  Yes, I'm sure
                </AppButton>
                <AppButton
                  color="alternative"
                  onClick={() => setOpenModal(false)}
                >
                  No, cancel
                </AppButton>
              </div>
            </div>
          </ModalBody>
        </Modal>
      </>
    </header>
  );
}

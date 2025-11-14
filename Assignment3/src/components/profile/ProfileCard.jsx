import { Avatar, Card } from "flowbite-react";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import AppButton from "../shared/AppButton/AppButton";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import { MdEdit } from "react-icons/md";
import ChangePasswordModal from "../modals/ChangePasswordModal";
import ChangePhotoModal from "../modals/ChangePhotoModal";

export function ProfileCard() {
  const [openModalPassword, setOpenModalPassword] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const { userData, isLoading, getProfileData, token } =
    useContext(AuthContext);

  const { mutate: changePassword } = useMutation({
    mutationFn: updatePassword,
    onSuccess: () => {
      toast.success("Password Changed Successfully", {
        theme: "dark",
        position: "top-center",
      });
      setOpenModalPassword(false);
    },
    onError: () => {
      toast.error("Password Changing Failed", {
        theme: "dark",
        position: "top-center",
      });
    },
  });

  async function updatePassword(data) {
    return await axios.patch(
      `${import.meta.env.VITE_BASE_URL}/users/change-password
`,
      data,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  const { mutate: changeProfilePhoto } = useMutation({
    mutationFn: uploadProfilePhoto,
    onSuccess: () => {
      toast.success("Photo Changed Successfully", {
        theme: "dark",
        position: "top-center",
      });
      setOpenModal(false);
      getProfileData(token);
    },
    onError: () => {
      toast.error("Photo Changing Failed", {
        theme: "dark",
        position: "top-center",
      });
    },
  });

  async function uploadProfilePhoto(data) {
    const formData = new FormData();
    formData.append("photo", data.photo[0]);

    return await axios.put(
      `${import.meta.env.VITE_BASE_URL}/users/upload-photo`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  return (
    <>
      <Card className="mt-4 max-w-3xl mx-auto">
        {isLoading && (
          <Skeleton
            className="h-80 mb-4"
            baseColor="#1F2937"
            highlightColor="#111827"
            count={1}
          />
        )}
        {userData && (
          <div className="flex flex-col items-center pb-10">
            {userData?.photo ? (
              <div className="relative">
                <Avatar
                  alt={userData?.name}
                  className="mb-3 rounded-full shadow-lg size-24 avatar"
                  img={userData?.photo}
                  rounded
                />
                <MdEdit
                  className="absolute bottom-0 right-0 cursor-pointer dark:bg-gray-900 dark:text-white p-2 size-8 rounded"
                  onClick={() => setOpenModal(true)}
                />
              </div>
            ) : (
              <div className="relative">
                <Avatar
                  alt={userData?.name}
                  className="mb-3 rounded-full shadow-lg size-24 avatar"
                  img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                  rounded
                />
                <MdEdit
                  className="absolute bottom-0 right-0 cursor-pointer dark:bg-gray-900 dark:text-white p-2 size-8 rounded"
                  onClick={() => setOpenModal(true)}
                />
              </div>
            )}
            <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
              {userData?.name}
            </h5>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {userData?.email}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {userData?.dateOfBirth}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {userData?.gender}
            </span>
            <div className="mt-4 flex space-x-3 lg:mt-6">
              <AppButton
                onClick={() => {
                  setOpenModalPassword(true);
                }}
                className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-center text-sm font-medium text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
              >
                Change Password
              </AppButton>
            </div>
          </div>
        )}
        <ChangePasswordModal
          openModalPassword={openModalPassword}
          setOpenModalPassword={setOpenModalPassword}
          changePassword={changePassword}
        />
      </Card>
      <ChangePhotoModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        changeProfilePhoto={changeProfilePhoto}
      />
    </>
  );
}

import { zodResolver } from "@hookform/resolvers/zod";
import {
  FileInput,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
} from "flowbite-react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import AppButton from "../shared/AppButton/AppButton";

const MAX_UPLOAD_SIZE = 4 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/jpg"];
const schema = z.object({
  photo: z
    .instanceof(FileList)
    .refine((files) => files.length === 1, "Please select ont image")
    .refine(
      (files) => files[0].size <= MAX_UPLOAD_SIZE,
      "Image size must be less than 4MB"
    )
    .refine(
      (files) => ALLOWED_IMAGE_TYPES.includes(files[0].type),
      "Image type must be jpeg, png or jpg"
    ),
});
export default function ChangePhotoModal({
  openModal,
  setOpenModal,
  changeProfilePhoto,
}) {
  const {
    register: registerChangePhoto,
    handleSubmit: handleSubmitChangePhoto,
    formState: { errors: errorsChangePhoto },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
  });
  return (
    <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
      <ModalHeader />
      <ModalBody>
        {errorsChangePhoto.photo && (
          <p className="text-sm text-red-500">
            {errorsChangePhoto.photo.message}
          </p>
        )}
        <form
          className="flex flex-col gap-4 w-full justify-center items-center"
          onSubmit={handleSubmitChangePhoto(changeProfilePhoto)}
        >
          <Label
            htmlFor="dropzone-file"
            className=" flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-600"
          >
            <div className="flex flex-col items-center justify-center pb-6 pt-5">
              <svg
                className="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click to upload</span> or drag
                and drop
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                SVG, PNG, JPG or GIF (MAX. 800x400px)
              </p>
            </div>
            <FileInput
              {...registerChangePhoto("photo")}
              id="dropzone-file"
              className="hidden"
              // ref={photoInputRef}
            />
          </Label>
          <AppButton type="submit" className="mt-4">
            Upload
          </AppButton>
        </form>
      </ModalBody>
    </Modal>
  );
}

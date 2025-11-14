import {
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";
import AppButton from "../shared/AppButton/AppButton";
import { useForm } from "react-hook-form";

export default function ChangePasswordModal({
  openModalPassword,
  setOpenModalPassword,
  changePassword,
}) {
  const {
    register: registerChangePassword,
    handleSubmit: handleSubmitChangePassword,
    formState: { isSubmitting: isSubmittingChangePassword },
  } = useForm({
    defaultValues: {
      password: "",
      newPassword: "",
    },
  });

  return (
    <Modal
      show={openModalPassword}
      size="md"
      popup
      onClose={() => setOpenModalPassword(false)}
    >
      <ModalHeader />
      <ModalBody>
        <form
          onSubmit={handleSubmitChangePassword(changePassword)}
          className="space-y-6"
        >
          <h3 className="text-xl font-medium text-gray-900 dark:text-white">
            Change Password
          </h3>

          <div>
            <Label htmlFor="currentPassword">Current Password</Label>
            <TextInput
              {...registerChangePassword("password")}
              id="currentPassword"
              type="password"
              placeholder="********"
            />
          </div>

          <div>
            <Label htmlFor="newPassword">New Password</Label>
            <TextInput
              {...registerChangePassword("newPassword")}
              id="newPassword"
              type="password"
              placeholder="********"
            />
          </div>

          <div className="flex gap-3">
            <AppButton type="submit" disabled={isSubmittingChangePassword}>
              Confirm
            </AppButton>
            <AppButton
              type="reset"
              onClick={() => setOpenModalPassword(false)}
              color="alternate"
            >
              Cancel
            </AppButton>
          </div>
        </form>
      </ModalBody>
    </Modal>
  );
}

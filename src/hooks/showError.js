import { toast } from "react-toastify";

export const showError = (message) => {

  toast.error(message, { autoClose: false, position: "top-right" });

  return null;
}
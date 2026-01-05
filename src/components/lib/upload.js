import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { storage } from "./firebase";

const upload = async (file) => {
  {
    /* to avoid conflicts with the storage of image name variable use date */
  }
  const date = new Date();
  const storageRef = ref(storage, `images/${date + file.name}`);

  const uploadTask = uploadBytesResumable(storageRef, file);

  {  /* Return a promise that resolves with the download URL */}
  return new Promise((resolve, reject) => {
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        console.log("Upload is " + progress + "% done");
      },
      (error) => {
        reject("Something went wrong", error.code);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          resolve(downloadURL);
        });
      }
    );
  });
};

export default upload;

{/* 
・Takes a file(as parameter) from the Auth component
・Creates a unique name using date
・Saves file to images/ folder in Firebase Storage
・Uploads file with progress tracking
・Gets download URL after upload
・Returns the download URL
  */}
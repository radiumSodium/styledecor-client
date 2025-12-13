import axios from "axios";

export default async function saveUserToDB(firebaseUser) {
  const user = {
    name: firebaseUser?.displayName || "",
    email: firebaseUser?.email,
    photoURL: firebaseUser?.photoURL || "",
  };

  await axios.put(`${import.meta.env.VITE_API_URL}/users`, user);
}

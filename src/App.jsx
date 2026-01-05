import Lottie from "lottie-react";
import Chat from "./components/chat/Chat";
import List from "./components/list/List";
import Detail from "./components/detail/Detail";
import Auth from "./components/auth/Auth";
import { useUserStore } from "./components/lib/userStore";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./components/lib/firebase"; // real auth
import loading from '../src/assests/loading.json';

const App = () => {
  const { currentUser, isLoading, fetchUserInfo } = useUserStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      fetchUserInfo(user ? user.uid : null);
    });

    return () => unsubscribe();
  }, [fetchUserInfo]);

 if (isLoading) {
    return (
      <div className="loading">
        <Lottie
          animationData={loading}
          loop
          style={{ width: 400, height: 400 }}
        />
      </div>
    );
  }
  return (
    <>
      {currentUser ? (
        <div className="container">
          <List />
          <Chat />
          <Detail />
        </div>
      ) : (
        <Auth />
      )}
    </>
  );
};

export default App;

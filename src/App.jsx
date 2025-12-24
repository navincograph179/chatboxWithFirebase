import Chat from "./components/chat/Chat"
import List from "./components/list/List"
import Detail from "./components/detail/Detail"
import Auth from "./components/auth/Auth"

const App = () => {
  const auth = false; //for testing purpose
  return (
    <>
      {auth ? (
        <div className="container">
          <List />
          <Chat />
          <Detail />
        </div>
      ) : (
        <Auth />
      )}
    </>
  )
}

export default App
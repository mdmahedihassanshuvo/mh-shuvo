import ChatWidget from "./components/ai/ChatWidget";
import { RouterProvider } from "react-router-dom";
import router from "./Route/Route";
import LoadingScreen from "./components/common/LoadingScreen";

export default function App() {
  return (
    <>
      <LoadingScreen />
      <RouterProvider router={router} />
      <ChatWidget />
    </>
  );
}

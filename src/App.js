import { RecoilRoot } from "recoil";
import { Login } from "./Components/Login";
import { Tasks } from "./Components/Tasks";
import UserData from "./Components/UserData";

function App() {
  return (
      <RecoilRoot>
        <Tasks />
        <Login />
        <UserData />
      </RecoilRoot>
  );
}

export default App;

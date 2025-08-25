import { useRecoilValue } from "recoil";
import { userState } from "../States/UserState";

const UserData = () => {
    const userData = useRecoilValue(userState);
    console.log(userData);

    return (
        <p>{userData.loggedIn ? "Logged In" : "Not Logged In"}</p>
    );
};

export default UserData;
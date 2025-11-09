import { useEffect, useState } from "react";
import { IC, Logo } from "../components/librery";
import { Outlet, useNavigate } from "react-router-dom";
import { Popup1 } from "./popup";
import { APP_VERSION } from "../services/config";
import LoadingPage from "../components/loadingPage";
import { clearAllRedux, setAdmin } from "../redux/store";
import { useSelector } from "react-redux";

export default function HomeLayout() {
  const navigate = useNavigate();

  const { busy } = useSelector((state: any) => state.data.admin);

  useEffect(() => {
    setAdmin({ busy: false });
  }, []);

  if (busy) return <LoadingPage />;
  return (
    <div className="w-full min-h-[100vh] flex flex-col">
      <div className="flex justify-between items-center gap-6 px-8 py-4 border-t border-b border-[#16263B] bg-[#010513]">
        <img
          src={Logo.app}
          className="h-12 mt-4 ml-8 cursor-pointer"
          onClick={() => navigate("/")}
        />
        <div className="flex items-center gap-6">
          <div className="text-sm text-[#4F8FE1]">v{APP_VERSION}</div>
          <Logout />
        </div>
      </div>
      <div className="flex justify-center w-full h-[calc(100vh-100px)] overflow-auto bg-gradient-to-b from-[#101B2D] via-[#142442] to-[#101B2D]">
        <Outlet />
      </div>
    </div>
  );
}

function Logout() {
  const navigate = useNavigate();
  const [selected, setselected] = useState(false);

  return (
    <>
      <div
        className="flex items-center gap-3 rounded-[28px] px-4 py-2 bg-[#256DC9] cursor-pointer"
        onClick={() => setselected(true)}
      >
        <img src={IC.logout} />
        Logout
      </div>
      <Popup1 selected={selected} close={() => setselected(false)}>
        <div className="w-[460px] p-10 flex flex-col items-center text-center">
          <img src={IC.logout1} />
          <div className="text-[22px] font-semibold pt-8 pb-4">
            Log out of your account?
          </div>
          <div>
            You’ll be signed out of your account and need to log in again.
          </div>
          <br /> <br />
          <div className="flex gap-[22px]">
            <button
              className="btn2 w-[190px]"
              onClick={() => setselected(false)}
            >
              Cancel
            </button>
            <button
              className="btn1 w-[190px]"
              onClick={() => {
                navigate("/auth/login");
                localStorage.setItem("authToken", "");
                clearAllRedux();
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </Popup1>
    </>
  );
}

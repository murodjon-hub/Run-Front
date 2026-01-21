import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Settings } from "./Settings";
import { useNavigate } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { useEffect } from "react";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import "../../../css/userPage.css";

export default function UserPage() {
  const navigate = useNavigate();
  const { authMember } = useGlobals();

  useEffect(() => {
    if (!authMember) {
      navigate("/");
    }
  }, [authMember, navigate]);

  return (
    <div className="user-page">
      <Container>
        <div className="my-page-frame">
          {/* LEFT SIDE */}
          <div className="my-page-left">
            <div className="settings-wrapper">
              <div className="menu-name">Modify Member Details</div>
              <div className="menu-content">
                <Settings />
              </div>
            </div>
          </div>

          <div className="my-page-right">
            <div className="order-info-box">
              <div className="order-user-img">
                <img
                  src={
                    authMember?.memberImage
                      ? `${serverApi}/${authMember.memberImage}`
                      : "/icons/default-user.svg"
                  }
                  className="order-user-avatar"
                  alt="User Avatar"
                />
              </div>

              <span className="order-user-name">
                {authMember?.memberNick || "User Name"}
              </span>

              <span className="order-user-prof">
                {authMember?.memberType || "USER"}
              </span>

              <div className="user-media-box">
                <FacebookIcon />
                <InstagramIcon />
                <TelegramIcon />
                <YouTubeIcon />
              </div>

              <div className="user-address-container">
                <LocationOnIcon />
                <span className="user-address-text">
                  {authMember?.memberAdress || "Do not exist"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import { useGlobals } from "../../hooks/useGlobals";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { Messages, serverApi } from "../../../lib/config";
import MemberService from "../../services/MemberService";
import "../../../css/userPage.css";

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();

  const [memberImage, setmemberImage] = useState<string>(
    authMember?.memberImage
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg"
  );

  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>({
    memberNick: authMember?.memberNick,
    memberPhone: authMember?.memberPhone,
    memberAdress: authMember?.memberAdress,
    memberDesc: authMember?.memberDesc,
    memberImage: authMember?.memberImage,
  });

  /** HANDLERS **/
  const memberNickHandler = (e: T) => {
    memberUpdateInput.memberNick = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const memberPhoneHandler = (e: T) => {
    memberUpdateInput.memberPhone = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const memberAdressHandler = (e: T) => {
    memberUpdateInput.memberAdress = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const memberDescribtionHandler = (e: T) => {
    memberUpdateInput.memberDesc = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  };

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (
        memberUpdateInput.memberNick === "" ||
        memberUpdateInput.memberPhone === "" ||
        memberUpdateInput.memberAdress === "" ||
        memberUpdateInput.memberDesc === ""
      ) {
        throw new Error(Messages.error3);
      }

      const member = new MemberService();
      const result = await member.updateMember(memberUpdateInput);
      setAuthMember(result);

      await sweetTopSmallSuccessAlert("Modified successfully!", 700);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleImageViewer = (e: T) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileType = file.type;
    const validateImageTypes = ["image/jpg", "image/jpeg", "image/png"];

    if (!validateImageTypes.includes(fileType)) {
      sweetErrorHandling(Messages.error5).then();
    } else {
      memberUpdateInput.memberImage = file;
      setMemberUpdateInput({ ...memberUpdateInput });
      setmemberImage(URL.createObjectURL(file));
    }
  };

  return (
    <Box className="settings">
      {/* Avatar Section */}
      <Box className="member-media-frame">
        <img src={memberImage} className="mb-image" alt="Profile" />
        <div className="media-change-box">
          <span>Upload image</span>
          <p>JPG, JPEG, PNG formats only!</p>
          <div className="up-del-box">
            <Button component="label">
              <CloudDownloadIcon />
              <input type="file" hidden onChange={handleImageViewer} />
            </Button>
          </div>
        </div>
      </Box>

      {/* Username Section */}
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Username</label>
          <input
            className="spec-input"
            type="text"
            placeholder={authMember?.memberNick || "Enter username"}
            value={memberUpdateInput.memberNick || ""}
            onChange={memberNickHandler}
          />
        </div>
      </Box>

      {/* Phone and Address Section */}
      <Box className="input-frame">
        <div className="short-input">
          <label className="spec-label">Phone</label>
          <input
            className="spec-input"
            type="text"
            placeholder={authMember?.memberPhone || "No phone"}
            value={memberUpdateInput.memberPhone || ""}
            onChange={memberPhoneHandler}
          />
        </div>
        <div className="short-input">
          <label className="spec-label">Address</label>
          <input
            className="spec-input"
            type="text"
            placeholder={authMember?.memberAdress || "No address"}
            value={memberUpdateInput.memberAdress || ""}
            onChange={memberAdressHandler}
          />
        </div>
      </Box>

      {/* Description Section */}
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Description</label>
          <textarea
            className="spec-textarea"
            placeholder={authMember?.memberDesc || "No description"}
            value={memberUpdateInput.memberDesc || ""}
            onChange={memberDescribtionHandler}
          />
        </div>
      </Box>

      {/* Save Button */}
      <Box className="save-box">
        <Button variant="contained" onClick={handleSubmitButton} disableElevation>
          Save Changes
        </Button>
      </Box>
    </Box>
  );
}


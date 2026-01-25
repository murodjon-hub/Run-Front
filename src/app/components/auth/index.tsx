import React, { useState, ChangeEvent, KeyboardEvent } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Fade from "@material-ui/core/Fade";
import { Fab, TextField, Typography, Box } from "@mui/material";
import styled from "styled-components";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";

/** 
 * STYLED COMPONENTS 
 * We use standard HTML elements as bases for styled-components to ensure 
 * maximum compatibility with TypeScript and avoid prop-passing issues.
 **/

const ModalWrapper = styled.div`
  display: flex;
  flex-direction: row;
  background-color: #ffffff;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.12);
  outline: none;
  width: 100%;
  max-width: ${(props: { maxWidth?: string }) => props.maxWidth || "800px"};
  border: 1px solid rgba(0, 0, 0, 0.05);
`;

const ImageContainer = styled.div`
  width: 42%;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  position: relative;

  @media (max-width: 768px) {
    display: none;
  }
`;

const AuthImage = styled.img`
  width: 100%;
  height: auto;
  max-height: 380px;
  object-fit: cover;
  border-radius: 20px;
  transition: transform 0.5s ease;
  &:hover {
    transform: scale(1.02);
  }
`;

const FormContainer = styled.div`
  width: 58%;
  padding: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;

  @media (max-width: 768px) {
    width: 100%;
    padding: 40px 24px;
  }
`;

const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 24px;

  & .MuiOutlinedInput-root {
    border-radius: 14px;
    background-color: #f8f9fa;
    transition: all 0.2s ease-in-out;
    
    &:hover {
      background-color: #f1f3f5;
    }
    
    &.Mui-focused {
      background-color: #ffffff;
      box-shadow: 0 0 0 4px rgba(25, 118, 210, 0.08);
    }
  }

  & .MuiInputLabel-outlined {
    transform: translate(14px, 16px) scale(1);
    &.MuiInputLabel-shrink {
      transform: translate(14px, -6px) scale(0.75);
    }
  }
`;

/**
 * FIX: To avoid TS2769, we wrap the MUI Fab component in a standard div 
 * or use a functional component approach for styling.
 */
const ButtonContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 12px;

  & .MuiFab-root {
    width: 100%;
    max-width: 240px;
    height: 52px;
    border-radius: 16px;
    text-transform: none;
    font-weight: 700;
    font-size: 1.05rem;
    letter-spacing: 0.3px;
    box-shadow: 0px 8px 16px rgba(25, 118, 210, 0.2);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &:hover {
      transform: translateY(-3px);
      box-shadow: 0px 12px 24px rgba(25, 118, 210, 0.3);
    }

    &:active {
      transform: translateY(-1px);
    }
  }
`;

const useStyles = makeStyles(() => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
}));

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const classes = useStyles();
  const { setAuthMember } = useGlobals();

  /** STATE **/
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");

  /** HANDLERS **/
  const handleUsername = (e: ChangeEvent<HTMLInputElement>) => setMemberNick(e.target.value);
  const handlePhone = (e: ChangeEvent<HTMLInputElement>) => setMemberPhone(e.target.value);
  const handlePassword = (e: ChangeEvent<HTMLInputElement>) => setMemberPassword(e.target.value);

  const handlePasswordKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (signupOpen) handleSignupRequest().then();
      else if (loginOpen) handleLoginRequest().then();
    }
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill = memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = { memberNick, memberPhone, memberPassword };
      const memberService = new MemberService();
      const result = await memberService.signup(signupInput);

      setAuthMember(result);
      handleSignupClose();
    } catch (err) {
      console.error("Signup Error:", err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memberNick !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = { memberNick, memberPassword };
      const memberService = new MemberService();
      const result = await memberService.login(loginInput);

      setAuthMember(result);
      handleLoginClose();
    } catch (err) {
      console.error("Login Error:", err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      {/* SIGNUP MODAL */}
      <Modal
        className={classes.modal}
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={signupOpen}>
          <ModalWrapper maxWidth="880px">
            <ImageContainer>
              <AuthImage src="/img/isometric-data-protection-concept-with-parent-child-login-window-lock-3d.png" alt="signup-visual" />
            </ImageContainer>
            <FormContainer>
              <Box textAlign="center" mb={5}>
                <Typography variant="h4" fontWeight="900" color="primary" gutterBottom sx={{ letterSpacing: "-0.5px" }}>
                  Create Account
                </Typography>
                <Typography variant="body1" color="textSecondary" sx={{ opacity: 0.8 }}>
                  Start your journey with us today.
                </Typography>
              </Box>
              
              <InputWrapper>
                <TextField
                  fullWidth
                  label="Username"
                  variant="outlined"
                  onChange={handleUsername}
                />
              </InputWrapper>
              <InputWrapper>
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  onChange={handlePhone}
                />
              </InputWrapper>
              <InputWrapper>
                <TextField
                  fullWidth
                  label="Password"
                  variant="outlined"
                  type="password"
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                />
              </InputWrapper>
              
              <ButtonContainer>
                <Fab
                  variant="extended"
                  color="primary"
                  onClick={handleSignupRequest}
                >
                  <PersonAddIcon sx={{ mr: 1.5 }} />
                  Sign Up
                </Fab>
              </ButtonContainer>
            </FormContainer>
          </ModalWrapper>
        </Fade>
      </Modal>

      {/* LOGIN MODAL */}
      <Modal
        className={classes.modal}
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={loginOpen}>
          <ModalWrapper maxWidth="780px">
            <ImageContainer>
              <AuthImage src="/img/isometric-data-protection-concept-with-parent-child-login-window-lock-3d.png" alt="login-visual" />
            </ImageContainer>
            <FormContainer>
              <Box textAlign="center" mb={5}>
                <Typography variant="h4" fontWeight="900" color="primary" gutterBottom sx={{ letterSpacing: "-0.5px" }}>
                  Welcome Back
                </Typography>
                <Typography variant="body1" color="textSecondary" sx={{ opacity: 0.8 }}>
                  Please enter your details to sign in.
                </Typography>
              </Box>

              <InputWrapper>
                <TextField
                  fullWidth
                  label="Username"
                  variant="outlined"
                  onChange={handleUsername}
                />
              </InputWrapper>
              <InputWrapper>
                <TextField
                  fullWidth
                  label="Password"
                  variant="outlined"
                  type="password"
                  onChange={handlePassword}
                  onKeyDown={handlePasswordKeyDown}
                />
              </InputWrapper>
              
              <ButtonContainer>
                <Fab
                  variant="extended"
                  color="primary"
                  onClick={handleLoginRequest}
                >
                  <LoginIcon sx={{ mr: 1.5 }} />
                  Log In
                </Fab>
              </ButtonContainer>
            </FormContainer>
          </ModalWrapper>
        </Fade>
      </Modal>
    </div>
  );
}

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LoginKakao = () => {
  const navigate = useNavigate();

  const REST_API_KEY = process.env.REACT_APP_REST_API_KEY;
  const REDIRECT_URI = process.env.REACT_APP_REDIRECT_URI;
  const link = `https://kauth.kakao.com/oauth/authorize?client_id=${REST_API_KEY}&redirect_uri=${REDIRECT_URI}&response_type=code`;

  useEffect(() => {
    // 현재 URL에서 인가 코드 추출
    const code = new URL(window.location.href).searchParams.get("code");
    console.log("Extracted code:", code);

    if (code) {
      // 서버로 인가 코드 전달
      axios
        .post("http://localhost:8080/api/auth/kakao", { code })
        .then((response) => {
          // 서버로부터 받은 응답 처리
          console.log(response.data);
          // 필요한 경우 사용자 정보를 저장하거나 리다이렉트 처리
          localStorage.setItem("userInfo", JSON.stringify(response.data.user));
          localStorage.setItem("isLoggedIn", "true");
          // 사용자의 메인 페이지로 리다이렉트
          navigate("/oauth/callback/kakao"); // 로그인 후 이동할 페이지로 리다이렉트
        })
        .catch((error) => {
          console.error("Error during Kakao login", error);
          // 에러 처리
        });
    }
  }, [navigate]);

  const handleKakaoLogin = () => {
    window.location.href = link;
  };

  return { handleKakaoLogin };
};

export default LoginKakao;

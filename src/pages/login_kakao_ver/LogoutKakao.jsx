import React from "react";
import axios from "axios";

const LogoutKakao = () => {
  const handleLogout = () => {
    if (!window.Kakao) {
      console.error("Kakao SDK가 로드되지 않았습니다.");
      return;
    }

    if (!window.Kakao.Auth.getAccessToken()) {
      console.log("로그인되어 있지 않습니다.");
      return;
    }

    window.Kakao.Auth.logout(() => {
      console.log("카카오 로그아웃 완료");
      localStorage.removeItem("isLoggedIn");
      axios
        .post("http://localhost:8080/api/auth/logout")
        .then(() => {
          console.log("서버 로그아웃 완료");
          window.location.reload(); // 페이지 새로고침
        })
        .catch((error) => {
          console.error("서버 로그아웃 중 오류 발생:", error);
        });
    });
  };

  // 함수를 객체의 일부로 반환
  return { handleKakaoLogout: handleLogout };
};

export default LogoutKakao;

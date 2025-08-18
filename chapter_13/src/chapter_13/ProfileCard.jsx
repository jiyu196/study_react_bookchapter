import React from "react";
import Card from "./Card";

function ProfileCard(props) {
  return(
      <Card title="Inje Lee" backgroundColor="#4ea04e">
        <p>안녕하세요, 소플입니다</p>
        <p>리액트를 사용해서 개발하고 있슴</p>
      </Card>
  );
}
export default ProfileCard;
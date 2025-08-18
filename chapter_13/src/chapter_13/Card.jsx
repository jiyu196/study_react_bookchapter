import React from "react";

function Card(props) {
  const {title, backgroundColor, children} = props;

  return(
      <div style={{
          margin: 8,
          padding: 8,
          borderRadius: 8,
          boxShadow: "0px 0px 4px grey",
          backgroundColor: backgroundColor || "white",
        // || or 연산자 쓴거. 있으면 표시, 없으면 표시안하기
        }}>
        {title && <h1>{title}</h1>}
        {children}
      </div>
  );
}
export default Card;
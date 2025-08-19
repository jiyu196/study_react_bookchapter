import React from "react";
import styled from "styled-components";

// const Button = styled.button `
//   color: ${props => props.dark ? "white" : "black"};
//   // props에 dark가 있으면 white, 없으면 black
//   background: ${props => props.dark ? "black" : "white"};
//   border: 1px solid black;
// `;

const Button = styled.button `
  color: ${props => props.dark ? "white" : "black"}; 
  background: ${props => props.dark};
  border: 1px solid black;
`;  // 이렇게도 가능

function Sample(props) {
  return(
      <div>
        <Button>Normal</Button>
        <Button dark={"blue"}>Dark</Button>
      </div>
  );
}

export default Sample;
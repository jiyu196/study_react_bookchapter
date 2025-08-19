import React from "react";
import styled from "styled-components";

const Button = styled.button`
  color: grey;
  border: 2px solid palevioletred;
`;

const RoundedButton = styled(Button) ` // 이렇게 괄호를 써서 컴포넌트를 넣을 수 있음
  border-radius: 16px;
`;

function Sample2(props) {
  return(
      <div>
        <Button type="button">Normal</Button>
        <RoundedButton>Rounded</RoundedButton>
      </div>
  );
}

export default Sample2;
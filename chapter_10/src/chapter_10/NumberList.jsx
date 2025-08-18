// NumberList.jsx
import React from "react";

// 1. 리스트를 표시할 때 반드시 키값이 있어야함.
// 2. 키값은 중복이 될 수 없음.

function NumberList(props) {
  const {numbers} = props;

  const listItems = numbers.map((number) =>
  <li key={number}>{number}</li>
  );
  return(
    <ul>{listItems}</ul>
  );
}

export default NumberList;
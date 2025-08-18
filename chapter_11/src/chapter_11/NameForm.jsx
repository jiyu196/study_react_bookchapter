// NameForm.jsx
// 폼: 사용자의 입력을 받는 태그
// 리액트에서는 폼태그를 사용하는 컴포넌트를
// ==> "제어컴포넌트" 라고 부름
// 사용자의 입력을 받는 변수는 useState를 사용.

import React, {useState} from "react";

function NameForm() {
  const[value, setValue] = useState("");
  // setValue는 변경할떄쓰는.  setValue없으면 화면에 입력되는게 나오지 않음.

  const handleChange = (event) => {
    setValue(event.target.value);
  }

  const handleSubmit = (event) => {
    alert("입력한 이름: " + value);
    event.preventDefault();
  }  //

  const handleClick = (event) => {
    setValue("");
  }

  return (
      <form onSubmit={handleSubmit}>
        <label>
          이름:
          <input type="text" value={value} onChange={handleChange} />
        </label>
        <button type="submit">제출</button>
        <button type="reset" onClick={handleClick}>다시쓰기</button>
      </form>
  );  // button의 타입(3가지가 있음)
      // -> button, submit, reset(form태그에 있는걸 다 초기화. 초기상태로 만들어주는.
      // 정보를 수정하는 경우, 잘못 수정했을 떄 reset을 넣으면 기존 상태.초기상태로 변함.)
}
export default NameForm;


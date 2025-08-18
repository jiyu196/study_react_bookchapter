import React, {useState} from "react";

export default function RequestForm(props) {

  const [value, setValue] = useState("")
  const [name, setName] = useState("")

  const handleChange = (e) => {
    setValue(e.target.value);
  }

  // 만약 입력받는 데이터가 여러개라면
  const handleChangeName = (e) => {
    setName(e.target.value);
  }

  const handleSubmit = (e) => {
    alert ("입력한 요청사항 : " + value);
    e.preventDefault();
    // submit을 막음.페이지이동 방지 역할 .return course..??랑 같은 역할
  }

  return(
      <form onSubmit={handleSubmit}>
        <label>
          이름 :
          <input value={name} onChange={handleChangeName} />
        </label>
        <br />
        <label>
          요청사항 :
          <textarea onChange={handleChange} placeholder={"요청사항을 입력."}>{value}</textarea>
        </label>
        <button>제출</button>
      </form>
  )
}
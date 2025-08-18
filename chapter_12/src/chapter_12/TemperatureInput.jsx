import React from "react";

const scaleNames = {
  c: "섭씨",
  f: "화씨",
};

function TemperatureInput(props) {
  const handleChange = (event) => {
    props.onTemperatureChange(event.target.value);
  };  // 입력되는 값들을 전부 props에서 가져오는. 그래서 useState를 사용하지 않음

  return(
      <fieldset>
        <legend>
          온도를 입력해 주세요(단위: {scaleNames[props.scale]});
        </legend>
        <input value={props.temperature} onChange={handleChange}/>
      </fieldset>
  );
}
export default TemperatureInput;
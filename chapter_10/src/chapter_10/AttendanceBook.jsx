import React from "react";

// , 치는거 습관들이기. 있어도 문제는 안되지만 없으면 문제가 되기 때문에
const students = [
  {
    id: 1,
    name: "Inje",
  },
  {
    id: 2,
    name: "Steve",
  },
  {
    id: 3,
    name: "Bill",
  },
  {
    id: 4,
    name: "Jeff",
  },
];

/* javascript에서의 화살표 함수
1. 표준형: (파라미터) => {return ~~;}
ex)
    const sum = (num1, num2) => {
      let sum = num1 + num2;
      return sum;
    }

2. 파라미터가 1개: 파라미터 => {return ~~;} :  ()괄호 생략 가능

3. 리턴문 1개만 존재(return문만 딱 하나 있을 떄): (파라미터) => ~~  : {} 와 return 예약어 생략
ex)
    const sum = (num1, num2) => num1 + num2;  // 중괄호 없이 한줄만 썼다, 리턴되는 값이다
*/


function AttendanceBook(props) {
  return(
      <ul>
        {students.map((student) => {
          return <li key={student.id}>{student.name}</li>;
        })}
        {students.map((student, index) =>
          <li key={index}>{student.name}</li>
        )}
      </ul>
  );
}
export default AttendanceBook;
// Web.jsx
import React from "react";
import Header from "./Header";
import Nav from "./Nav";
import Article from "./Article";

// 파일로 만들어주는 방법 외에 이건 다른 방법임.
// 이렇게 내부에서 함수로 정의해줬을 때에는 export  안해도 됨.
// function Header(props) {
//    return(
//       <div>
//         <h1><a href="/">WEB</a></h1>
//       </div>
//   );
// }
//
// function Nav(props) {
//    return(
//       <div>
//         <ol>
//           <li><a href="/">html</a></li>
//           <li><a href="/">css</a></li>
//           <li><a href="/">javascript</a></li>
//         </ol>
//       </div>
//   );
// }
//
// function Article(props) {
//     return(
//       <div>
//         <h1>!Welcome!</h1>
//         <p>Hello, WEB.</p>
//       </div>
//   );
// }

// 함수형 컴포넌트
// 컴푸넌트의 이름의 첫글자는 대문자로 씀.
function Web(props) {
  // Header
  // Nav
  // Article
  const lists = [
    {id:1, title:"html", content: "html is...",},
    {id:2, title:"css", content: "css is...",},
    {id:3, title:"javascript", content: "js is...",},
  ];

  return (
      // 최상단 element는 하나여야함.
      <div>
        <Header title="WEB"/>
        <Nav lists={lists}/>
        <Article title="Welcome" content="!Hello, WEB!"/>
      </div>
  );
}
// 다른 컴포넌트에서 사용할 수 있도록 하기 위한 선언임.

export default Web;
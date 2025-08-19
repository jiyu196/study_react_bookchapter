// Web.jsx
import React, {useState} from "react";
import Header from "./Header";
import Nav from "./Nav";
import Article from "./Article";
import Create from "./Create";
import Update from "./Update";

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
//   const lists = [
//     {id:1, title:"html", content: "html is...",},
//     {id:2, title:"css", content: "css is...",},
//     {id:3, title:"javascript", content: "js is...",},
//   ];

// 함수형 컴포넌트
// 컴푸넌트의 이름의 첫글자는 대문자로 씀.
function Web(props) {
  // let mode = 'Welcome';
  const [mode, setMode] = useState('Welcome')
  // 글을 읽거나 수정할때 사용할 id값
  const [id, setId] = useState(0);
  // 글을 등록할때 사용할 id값
  const [nextId, setNextId] = useState(4);

  const [lists,setLists] = useState([
      {id:1, title:"html", content: "html is...",},
      {id:2, title:"css", content: "css is...",},
      {id:3, title:"javascript", content: "js is...",},
]);

  let content = null; // Article 컴포넌트 내용 저장변수

  if (mode === 'Welcome') {
    content = <Article title="Welcome~~" content="!Hello, WEB!"/>;
  }
  else if (mode === 'Read') {
    // 클릭한 내용 출력

    // let title = '';
    // let body = '';  // 이렇게 따로 변수로 만들지 않고

    for (let i = 0; i < lists.length; i++) {
      if (lists[i].id === id) {
        content = <Article title={lists[i].title} content={lists[i].content}/>
        // 이렇게도 써도됨.
      }
    }
  }
  else if (mode === 'Create') {
    content = <Create onCreate={(_title, _content) => {
      const newList = {id: nextId, title: _title, content: _content,};
      // 이제 이걸 lists에 집어넣어야함
      const newLists = [...lists];
      newLists.push(newList);
      // lists에 값을 넣는다.  push를 사용한다해서 다이렉트로 들어가지 않기 때문에 lists라는 객첸를 만들어서 넣은거임
      setLists((newLists));  // setLists로만 값이 들어감. set까지 써줘야함.
      setNextId(nextId + 1);  // ++연산자는 불가능
      console.log(lists);
      setId(newList.id);
      setMode('Read');
    }}/>;
    // onCreate라는 함수를 만들어서 전달을 해줘야함. title, content 값도 받아서
    // 그리고 나서 title, content를 위에 lists에 추가시켜야함
  } // mode가 Create일때 content가 바뀐다 라는 뜻
  else if (mode === 'Update') {
    // Update가 사용할 수 있는 공간 만들어주기
    for (let i = 0; i < lists.length; i++) {
      if (lists[i].id === id) {
        content = <Update {...lists[i]} onUpdate={(_title, _content) => {
          const updateList = {id: id, title: _title, content: _content};
          const updateLists = [...lists];
          for (let i = 0; i < updateLists.length; i++) {
            if(updateLists[i].id === id ) {
              updateLists[i] = updateList;
              break;
            }
          }
          setLists(updateLists);
          setMode('Read') // update. 수정된 후에는 읽기모드로
        }}/>;
      }
    }
  }
  else if (mode === 'Delete') {

  }

  // Header
  // Nav
  // Article

  return (
      // 최상단 element는 하나여야함.
      <div>
        <Header title="WEB" onChangeMode={() => {
          setMode('Welcome')
        }}/>
        <Nav lists={lists} onChangeMode={(_id) => {
          // mode = 'Read';
          setMode('Read');
          setId(_id)
        }}/>
        {content}
        <ul>
          <li><a href="/" onClick={(event) => {
            event.preventDefault();
            setMode('Create');
          }}>Create</a></li>
          {mode === 'Read' && <li><a href="/" onClick={(event) => {
            event.preventDefault();
            setMode('Update');  // setMode가 명령어 같은건가?
          }}>Update</a></li>}
          {mode === 'Read' && <li><a href="/" onClick={(event) => {
            event.preventDefault();
            // 삭제된 것을 담을 공간 만들기
            const newLists = [];
            for (let i = 0; i < lists.length; i++) {
              if (lists[i].id !== id) {
                newLists.push(lists[i]);
              }
            }
            setLists(newLists);
            setMode('Welcome')
          }}>Delete</a></li>}
        </ul>
      </div>
  );
}
// 다른 컴포넌트에서 사용할 수 있도록 하기 위한 선언임.

export default Web;
import React from "react";

function Nav(props) {
  const lists = props.lists;
  // const {lists} = props;   // 이건 props 안에 lists가 있을 때만 사용가능

  // // 1. map 배열 사용
  // const listItems = lists.map((list) =>
  //     <li key={lists.id}><a href="/">{list.title}</a></li>
  // )

  // 2. for() 문 사용
  const lis = [];
  for(let i = 0; i < lists.length; i++) {
    let list = lists[i];
    lis.push(<li key={list.id}><a id={list.id} href="/" onClick={(event) => {
      event.preventDefault();
      props.onChangeMode(Number(event.target.id)); // props의 mode가 바뀌어야해서 onchangeMode
    }}>{list.title}</a></li>);
  }

  return(
      <div>
        <ol>
          {lis}
        </ol>
      </div>
  );
}
export default Nav;
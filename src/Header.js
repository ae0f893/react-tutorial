import { Link } from "react-router-dom";

function Header() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/verify">検証</Link>
        </li>
        <li>
          <Link to="/style">Reactの流儀</Link>
        </li>
        <li>
          <Link to="/renderList">リストのレンダー</Link>
        </li>
        <li>
          <Link to="/interactivity">インタラクティビティの追加</Link>
        </li>
        <li>
          <Link to="/context">コンテキスト</Link>
        </li>
        <li>
          <Link to="/ref">refで値を参照する/DOM操作する</Link>
        </li>
        <li>
          <Link to="/effect">エフェクトを使って同期を行う</Link>
        </li>
        <li>
          <Link to="/modal">モーダルサンプル</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Header;

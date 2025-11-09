import { BrowserRouter, Route, Switch } from "react-router-dom";
import Header from "./Header";
import StyleReact from "./styleReact/StyleReact";
import Verify from "./verify/Verify";
import RenderList from "./renderList/RenderList";
import interactivity from "./interactivity/Interactivity";
import Context from "./context/Context";
import Effect from "./effect/Effect";
import Main from "./modal/Main";
import styles from "./local.module.css";

import clsx from "clsx";
import Ref from "./ref/Ref";

function Home() {
  return (
    <div>
      <div className="red bg-yellow">
        <h1>Hello React</h1>
      </div>
      {/* ハイフンを含む場合はブラケット記法で参照する */}
      <div className={clsx(styles.red, styles["bg-color"])}>
        <p>ローカルCSSを適用</p>
      </div>
    </div>
  );
}

function NotFound() {
  return <h1>このページは用意されていません。</h1>;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Switch>
          <Route path="/" exact component={Home}></Route>
          <Route path="/verify" component={Verify}></Route>
          <Route path="/style" component={StyleReact}></Route>
          <Route path="/renderList" component={RenderList}></Route>
          <Route path="/interactivity" component={interactivity}></Route>
          <Route path="/context" component={Context}></Route>
          <Route path="/ref" component={Ref}></Route>
          <Route path="/effect" component={Effect}></Route>
          <Route path="/modal" component={Main}></Route>
          <Route component={NotFound} />
        </Switch>
      </BrowserRouter>
    </div>
  );
}

export default App;

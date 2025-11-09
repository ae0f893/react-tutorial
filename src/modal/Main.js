import { useState } from "react";
import Modal from "./Modal";

export default function Main() {
  // モーダルの表示状態を管理するState
  const [isModalOpen, setIsModalOpen] = useState(false);

  // モーダルを開く/閉じる関数
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div>
      <h1>メインページコンテンツ</h1>

      {/* モーダルを開くボタン */}
      <button onClick={openModal}>プロフィールを編集</button>

      {/* モーダルコンポーネントの利用 */}
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        {/* childrenとして渡すコンテンツ */}
        <h2>プロフィール編集</h2>
        <p>ここで編集フォームが入ります。</p>
      </Modal>
    </div>
  );
}

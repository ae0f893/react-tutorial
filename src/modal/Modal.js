import React from "react";

// モーダル全体（オーバーレイとコンテンツ）のコンポーネント
const Modal = ({ isOpen, onClose, children }) => {
  // isOpenがfalseの場合は何もレンダリングしない
  if (!isOpen) return null;

  return (
    // オーバーレイ全体（クリックで閉じられるようにする）
    <div
      className="modal-overlay"
      // onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 1000,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* モーダルの中身。オーバーレイのonClickが発火しないようにイベントを阻止 */}
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "5px",
        }}
      >
        {children} {/* モーダルに渡された内容を表示 */}
        <button onClick={onClose}>閉じる</button>
      </div>
    </div>
  );
};

export default Modal;

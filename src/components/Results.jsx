import React from 'react'
// Thông thường có thể truyền với props
// Hoặc có thể phân rã nó như sau
const Results = ({ score, totalQuestions, restartQuiz, rewatchQuiz}) => {
  return (
    <div>
        <h2>Kết Quả</h2>
        <p className="result">Bạn trả lời đúng {score}/{totalQuestions} câu ###</p>
        {/* Khi muốn dùng props thì có thể props.thuocTinh do */}
        <div className="resultButtonsContainer">
            <button className="result-button" onClick={rewatchQuiz}>Xem lại</button>
            <button className="result-button" onClick={restartQuiz}>Làm lại</button>
        </div>
    </div>
  )
}

export default Results;
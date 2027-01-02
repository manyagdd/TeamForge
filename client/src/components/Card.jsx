function Card({ title, description, status }) {
  return (
    <div className="border border-[#E2D3C1] rounded-lg p-6 bg-[#FFFDF9] hover:shadow-md transition">

      <div className="w-10 h-10 rounded-md bg-[#E8DCCB] flex items-center justify-center text-[#795548] font-bold mb-4">
        TF
      </div>

      <h3 className="text-lg font-semibold text-[#4A3028] mb-2">
        {title}
      </h3>

      <p className="text-[#795548] text-sm leading-relaxed mb-5">
        {description}
      </p>

      <span className="text-sm text-[#795548] bg-[#F1E8DC] px-3 py-1 rounded">
        {status}
      </span>

    </div>
  )
}

export default Card
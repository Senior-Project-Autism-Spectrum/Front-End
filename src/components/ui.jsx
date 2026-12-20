export const card = 'bg-white rounded-2xl border border-slate-100 shadow-sm'
export const cardHover = `${card} transition-all duration-200 hover:border-blue-200 hover:shadow-md`
export const input = `${card} w-full px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-300`

export function Btn({ children, onClick, variant = 'primary', className = '' }) {
  const styles =
    variant === 'primary'
      ? 'bg-primary text-white hover:opacity-95'
      : variant === 'soft'
        ? 'bg-soft text-primary hover:bg-blue-100'
        : 'bg-white text-primary border border-slate-200 hover:bg-slate-50'

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-full py-3 font-semibold text-sm transition-all cursor-pointer ${styles} ${className}`}
    >
      {children}
    </button>
  )
}

export const Title = ({ children }) => <h1 className="text-2xl font-bold text-slate-800 mb-5">{children}</h1>
export const Label = ({ children }) => <label className="block text-sm font-semibold text-slate-700 mb-2 mt-4">{children}</label>
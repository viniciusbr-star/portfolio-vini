// Desenho dos óculos da foto. Troque por um desenho seu quando quiser.
export function Oculos({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 60"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 18c24-9 72-9 96 0 1 17-8 29-24 29-11 0-16-6-19-13-2-4-8-4-10 0-3 7-8 13-19 13-16 0-25-12-24-29Z" />
      <path d="M12 20 3 27M108 20l9 7" />
      <path d="M27 25c5-3 10-4 16-4M74 22c4 0 8 1 11 2" strokeWidth="4" />
    </svg>
  )
}

interface AgentCardProps {
  name: string
  role: string
  description: string
  isSynthesis?: boolean
}

export function AgentCard({ name, role, description, isSynthesis = false }: AgentCardProps) {
  return (
    <div 
      className={`
        p-6 border-2 rounded-lg transition-all duration-300
        ${isSynthesis 
          ? 'border-navy-900 bg-navy-900 text-navy-50 col-span-full lg:col-span-2' 
          : 'border-navy-200 bg-card hover:border-navy-400 hover:shadow-lg hover:shadow-navy-900/5'
        }
      `}
    >
      <h3 className={`font-serif text-xl mb-1 ${isSynthesis ? 'text-navy-50' : 'text-navy-900'}`}>
        {name}
      </h3>
      <p className={`text-xs tracking-wider mb-3 ${isSynthesis ? 'text-navy-300' : 'text-navy-500'}`}>
        {role}
      </p>
      <p className={`text-sm leading-relaxed ${isSynthesis ? 'text-navy-200' : 'text-navy-600'}`}>
        {description}
      </p>
    </div>
  )
}

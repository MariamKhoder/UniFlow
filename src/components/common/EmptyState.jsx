import StateCard from '../courses/StateCard'

function EmptyState({ title, text, icon, children }) {
  return (
    <StateCard icon={icon} title={title} text={text}>
      {children}
    </StateCard>
  )
}

export default EmptyState
import './SepparatorLine.css'

export const SepparatorLine = ({
  className = ''
}: { className?: string }) => {
  return (
    <div className={`sepparator-line ${className}`} />
  )
}
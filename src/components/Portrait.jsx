import eduardoPhoto from '../assets/eduardo.jpg'

export default function Portrait({ className = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={eduardoPhoto}
        alt="Eduardo Adriano dos Santos"
        className="h-full w-full object-cover"
        style={{ objectPosition: 'center 22%' }}
      />
    </div>
  )
}

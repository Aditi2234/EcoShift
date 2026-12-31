export default function Card({ title, description, image, action }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3 shadow-sm sm:block sm:p-6">
      {image && <img src={image} alt={title} className="size-20 shrink-0 rounded-lg object-cover sm:mb-3 sm:h-40 sm:w-full" />}
      <div>
        <h3 className="font-semibold sm:text-xl">{title}</h3>
        <p className="mt-1 text-sm text-gray-600 sm:mt-2 sm:text-base">{description}</p>
        {action && <button className="mt-2 text-sm font-semibold text-green-700 sm:mt-4 sm:text-base">{action}</button>}
      </div>
    </div>
  )
}
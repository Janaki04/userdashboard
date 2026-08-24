export default function UserCard({ user }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900">{user.name}</h3>
            <p className="text-xs font-medium text-indigo-600">@{user.username}</p>
          </div>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
            ID: {user.id}
          </span>
        </div>

        <div className="mt-4 space-y-2 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 w-16">Email:</span>
            <a href={`mailto:${user.email}`} className="text-indigo-600 hover:underline truncate">
              {user.email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 w-16">Phone:</span>
            <span className="truncate">{user.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700 w-16">Website:</span>
            <a
              href={`https://${user.website}`}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 hover:underline truncate"
            >
              {user.website}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span className="font-medium text-gray-700">Company</span>
        <span className="font-semibold text-gray-900 truncate max-w-[150px]">{user.company?.name || '—'}</span>
      </div>
    </div>
  );
}
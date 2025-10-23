"use client";

export function UserProfile({name, job, profilepicture}: {name: string, job: string, profilepicture: string}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-end">
        <span className="font-semibold">{name}</span>
        <span className="text-sm text-gray-400">{job}</span>
      </div>
      <div className="size-11 overflow-hidden rounded-full border border-blue-400/30">
        <img src={profilepicture} alt="profile" className="size-full object-cover"/>
      </div>
    </div>
  )
}

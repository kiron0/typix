import { Config } from "@/config"

export function Footer() {
  return (
    <div className="fixed bottom-0 p-4 text-gray-500 dark:text-gray-400">
      <p className="text-center text-[10px] font-semibold md:text-xs">
        Developed by{" "}
        <a
          href={Config.author.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-400 dark:text-yellow-400"
        >
          {Config.author.name}
        </a>
      </p>
    </div>
  )
}

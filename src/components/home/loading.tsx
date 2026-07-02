import { Loader2Icon } from "lucide-react"

const loading = () => {
  return (
    <div className="flex-center min-h-96 h-full w-full">
        <Loader2Icon className="animate-spin size-8 text-green-950"/>
    </div>
  )
}

export default loading
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { SquareArrowOutUpRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface page {
    id?: number,
    content?: string,
    title?: string,
    published?: boolean,
    slug?: string
}

export function PageDetailsDrawer({data, setData} : {data: page | null, setData: any}) {
    const [publishLoading, setPublishLoading] = useState(false)
    const [deleteLoading, setDeleteLoading] = useState(false)
    const router = useRouter()

    const publishPage = async (status: boolean) => {

        setPublishLoading(true)

        const request = await fetch('http://lvh.me:3000/api/pages/' + data?.id, {
            method: 'PUT',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                published: status
            }),
            credentials: "include"
        })

        const response = await request.json()

        setData({
            ...data,
            published: status
        })

        setPublishLoading(false)
    }

    const deletePage = async () => {

        setDeleteLoading(true)

        const request = await fetch('http://lvh.me:3000/api/pages/' + data?.id, {
            method: 'DELETE',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            credentials: "include"
        })

        if (request.status === 200) {
            router.push('/dashboard/pages')
        }

        setDeleteLoading(false)
    }

    const handlePublishClick = () => {
        publishPage(true)
        
    }

    const handleUnpublishClick = () => {
        publishPage(false)
    }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="bg-slate-500 rounded cursor-pointer flex gap-3 text-white border-slate-500 hover:bg-slate-600 hover:text-white">
            <SquareArrowOutUpRight />
            <span>Open</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Page Details</SheetTitle>
          <SheetDescription>
            Customize your page and publish it when it's ready
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-2">
            <small>Title</small>
            <p>{data?.title}</p>
          </div>
          <div className="grid gap-2">
            <small>Slug</small>
            <p>{data?.slug}</p>
          </div>
          <div className="grid gap-2">
            <small>Published</small>
            <p>{data?.published ? "Yes" : "No"}</p>
          </div>
        </div>
        <SheetFooter>
            {
                publishLoading ? (
                    <Button type="button" className="bg-gray-200 text-slate-500 hover:bg-gray-200">Sending ...</Button>
                ) : (
                    data?.published ? (
                        <Button type="button" onClick={handleUnpublishClick} className="bg-blue-600 hover:bg-blue-700 cursor-pointer">Unpublish</Button>
                    ) : (
                        <Button type="button" onClick={handlePublishClick} className="bg-blue-600 hover:bg-blue-700 cursor-pointer">Publish</Button>
                    )
                )
            }

            {
                deleteLoading ? (
                    <Button type="button" className="bg-gray-200 text-slate-500 hover:bg-gray-200">Sending ...</Button>
                ) : (
                    <Button variant="outline" onClick={deletePage} className="bg-red-500 text-white border-red-500 hover:bg-red-600 hover:text-white cursor-pointer">Delete</Button>
                )
            }
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

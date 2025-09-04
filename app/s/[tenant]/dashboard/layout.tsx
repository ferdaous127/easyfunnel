import DashboardSidebar from "@/components/dashboard-sidebar"
import UserHeader from "@/components/user-header"
import { headers } from "next/headers"

const DashboardLayout = async ({children}: {children: React.ReactNode}) => {

  const fullName = (await headers()).get('x-user-name') || "User"

  return (
    <>
        <UserHeader fullName={fullName} />
        <div className="relative grid grid-cols-5">
            <DashboardSidebar />
            <div className="col-span-4 py-10 px-12">
              {children}
            </div>
        </div>
    </>
  )
}

export default DashboardLayout
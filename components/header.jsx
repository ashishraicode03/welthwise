import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs"
import Image from "next/image"
import Link from "next/link"
import { Button } from "./ui/button"
import { LayoutDashboard } from "lucide-react"
import { Item } from "@radix-ui/react-dropdown-menu"
import { checkUser } from "@/lib/checkUser"

const header = async () => (
    await checkUser(),
    <div className=" fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/">
                <Image src={"/logo.png"}
                    alt="welthwise logo"
                    width={80}
                    height={200}
                    className="h-12 w-auto object-contain" />
            </Link>
            <div className="flex items-center space-x-4">
                <SignedIn>
                    <Link href={"/dashboard"} className="text-gray-600 hover:text-blue-600 flex items-center gap-2"> 
                    <Button variant="outline">
                    <LayoutDashboard size={18}/>
                     <span className="hidden md:inline">Dashboard</span>  
                    </Button>
                    </Link>

                    <Link href={"/transactions/create"}>
                    <Button className="flex items-center gap-2">
                    <LayoutDashboard size={18}/>
                     <span className="hidden md:inline">Add Transaction</span>  
                    </Button>
                    </Link>

                </SignedIn>

            <SignedOut>
                <SignInButton forceRedirectUrl="/dashboard">
                <Button variant="outline">Login</Button>
                </SignInButton>
            </SignedOut>
            <SignedIn>
                <UserButton  appearance={{
                    elements: {
                        avatarBox: "h-10 w-10",
                    }
                }}/>
            </SignedIn>
            </div>
        </nav>
    </div>
)

export default header